import { open, readFile, writeFile } from 'node:fs/promises'
import { v4 as uuidv4 } from 'uuid'
import { addNotesQuestions } from './questions.js'
import { asciiSpinnerStart, asciiSpinnerEnd } from './asciiSpinner.js'
import 'dotenv/config'

export async function addNotes(inquirerPrompt) {
  const addNotesAnswer = await inquirerPrompt(addNotesQuestions)
  const notesObj = {
    id: uuidv4(),
    created_at: new Date().toISOString().split('T')[0],
    ...addNotesAnswer,
  }
  const openFile = await open(process.env.FILE_PATH, 'a+')
  let fileContents = await readFile(process.env.FILE_PATH)

  if (fileContents == '') {
    fileContents = []
  } else {
    fileContents = JSON.parse(fileContents)
  }

  const notesJSON = JSON.stringify(notesObj)
  fileContents.push(notesJSON)
  const spinner = asciiSpinnerStart('Note is being saved...', 'circle')

  const isNoteSaved = await new Promise((res, rej) => {
    setTimeout(async () => {
      const result = await writeFile(
        process.env.FILE_PATH,
        JSON.stringify(fileContents),
      )
      if (result == undefined) {
        res(true)
      } else {
        rej(false)
      }
    }, 5000)
  })

  if (isNoteSaved) {
    openFile?.close()
    asciiSpinnerEnd(spinner, 'Note has been saved successfully!')
  }
}
