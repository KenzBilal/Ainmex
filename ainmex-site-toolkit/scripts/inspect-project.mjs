import { connect } from "framer-api"

const projectUrl = process.env.FRAMER_PROJECT_URL
const apiKey = process.env.FRAMER_API_KEY

if (!projectUrl || !apiKey) {
  throw new Error(
    "Set FRAMER_PROJECT_URL and FRAMER_API_KEY in ainmex-site-toolkit/.env.local before running this command.",
  )
}

const framer = await connect(projectUrl, apiKey)

try {
  const project = await framer.getProjectInfo()
  const webPages = await framer.getNodesWithType("WebPageNode")
  const designPages = await framer.getNodesWithType("DesignPageNode")
  const codeFiles = await framer.getCodeFiles()

  const summarizeNode = async (node, depth = 0) => {
    const children = depth < 3 ? await node.getChildren() : []
    return {
      id: node.id,
      name: node.name,
      type: node.constructor.name,
      width: node.width,
      height: node.height,
      layout: node.layout,
      childCount: children.length,
      children: await Promise.all(
        children.map((child) => summarizeNode(child, depth + 1)),
      ),
    }
  }

  const summarizePage = async (page) => ({
    id: page.id,
    name: page.name,
    path: page.path ?? null,
    draft: page.draft ?? false,
    children: await Promise.all(
      (await page.getChildren()).map((child) => summarizeNode(child)),
    ),
  })

  console.log(
    JSON.stringify(
      {
        project: { name: project.name, id: project.id },
        webPages: await Promise.all(webPages.map(summarizePage)),
        designPages: await Promise.all(designPages.map(summarizePage)),
        codeFiles: codeFiles.map(({ name, path }) => ({ name, path })),
        codeFileDiagnostics: await Promise.all(
          codeFiles.map(async (file) => ({
            path: file.path,
            diagnostics: await file.typecheck(),
          })),
        ),
      },
      null,
      2,
    ),
  )
} finally {
  await framer.disconnect()
}
