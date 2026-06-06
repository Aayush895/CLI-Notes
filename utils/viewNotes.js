import { readFile } from 'node:fs/promises'
import chalk from 'chalk'
import ErrorHandling from '../Errors/ErrorHandling.js'
import 'dotenv/config'

export async function viewNotes() {
  try {
    const fileContents = await readFile(process.env.FILE_PATH)
    const parsedFileContent = JSON.parse(fileContents)
    parsedFileContent.map((fileContent, idx) => {
      const parsedCotent = JSON.parse(fileContent)
      console.log(chalk.blue.bold(`${idx + 1}. ${parsedCotent.notes_title}`))
      console.log(
        chalk.hex('#2A5470').bgWhite(`\n${parsedCotent.notes_desc}\n`),
      )
    })
  } catch (error) {
    if (error.code == 'ENOENT') {
      console.log(
        chalk.red(`\nPlease add a note to view all the saved the notes!\n`),
      )
      return
    }

    throw new ErrorHandling(error?.code, error?.message, error)
  }
}
