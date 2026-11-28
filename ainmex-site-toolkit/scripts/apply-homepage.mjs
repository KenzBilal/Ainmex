import { readFile } from "node:fs/promises"
import { connect } from "framer-api"

const projectUrl = process.env.FRAMER_PROJECT_URL
const apiKey = process.env.FRAMER_API_KEY

if (!projectUrl || !apiKey) {
  throw new Error("FRAMER_PROJECT_URL and FRAMER_API_KEY must be set in .env.local.")
}

const code = await readFile(new URL("../framer-home/AinmexHomepage.tsx", import.meta.url), "utf8")
const framer = await connect(projectUrl, apiKey)

try {
  const project = await framer.getProjectInfo()
  if (project.name !== "AINMEX") {
    throw new Error(`Connected project is "${project.name}", not "AINMEX". No edits were applied.`)
  }

  const files = await framer.getCodeFiles()
  const existingFile = files.find((file) => file.name === "AINMEXHomepage.tsx")
  const codeFile = existingFile
    ? await existingFile.setFileContent(code)
    : await framer.createCodeFile("AINMEXHomepage.tsx", code)
  const component = codeFile.exports.find(
    (item) => item.type === "component" && item.isDefaultExport,
  )

  if (!component) {
    throw new Error("Framer did not find a default Code Component export in AINMEXHomepage.tsx.")
  }

  const homePage = (await framer.getNodesWithType("WebPageNode")).find((page) => page.path === "/")
  if (!homePage) throw new Error("The AINMEX project has no homepage at path '/'.")

  const pageRoots = await homePage.getChildren()
  const desktop = pageRoots.find((node) => node.name === "Desktop") ?? pageRoots[0]
  if (!desktop) throw new Error("The AINMEX homepage has no canvas root frame.")

  await desktop.setAttributes({
    name: "AINMEX Homepage",
    width: "100%",
    height: "fit-content",
    layout: "stack",
    gap: "0px",
    padding: "0px",
    overflow: "hidden",
    backgroundColor: "#ffffff",
  })

  const instances = await framer.getNodesWithType("ComponentInstanceNode")
  let instance = instances.find((node) => node.insertURL === component.insertURL)

  if (instance) {
    await framer.setParent(instance.id, desktop.id)
    await instance.setAttributes({ name: "AINMEX Homepage", width: "1fr", height: "fit-content" })
  } else {
    instance = await framer.addComponentInstance({
      url: component.insertURL,
      parentId: desktop.id,
      attributes: { name: "AINMEX Homepage", width: "1fr", height: "fit-content" },
    })
  }

  const starterLayers = (await desktop.getChildren()).filter(
    (node) => node.id !== instance.id && (node.name === "Personal welcome" || node.constructor.name === "BooleanShapeNode"),
  )

  if (starterLayers.length > 0) {
    await framer.removeNodes(starterLayers.map((node) => node.id))
  }

  console.log("Added the responsive AINMEX homepage to the project draft.")
  console.log(`Homepage: ${homePage.path} · component: ${codeFile.name}`)
  console.log("The project has not been published.")
} finally {
  await framer.disconnect()
}
