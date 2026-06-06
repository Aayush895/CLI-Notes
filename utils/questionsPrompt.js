import chalk from 'chalk'
import { userQuestions } from './questions.js'
import { ADD_NOTES, DELETE_NOTE, SEARCH_NOTE, VIEW_NOTES } from './constants.js'
import ErrorHandling from '../Errors/ErrorHandling.js'
import { addNotes } from './addNotes.js'
import { viewNotes } from './viewNotes.js'
import { searchNotes } from './searchNotes.js'
import { deleteNotes } from './deleteNotes.js'

export async function questionsPrompt(inquirerPrompt) {
  try {
    const answers = await inquirerPrompt(userQuestions)
    if (answers.user_options == ADD_NOTES) {
      await addNotes(inquirerPrompt)
    } else if (answers.user_options == VIEW_NOTES) {
      await viewNotes()
    } else if (answers.user_options == SEARCH_NOTE) {
      await searchNotes()
    } else if (answers.user_options == DELETE_NOTE) {
      await deleteNotes()
    } else {
      console.log(
        chalk.green('Thank you for using our app, Goodbye fellow hacker!!!'),
      )
      process.exit(0)
    }
  } catch (error) {
    if (error?.code == 'ENOENT') {
      throw new ErrorHandling(
        'ENOENT',
        'notes.json not found. Create it first or initialize storage.',
        error,
      )
    }

    throw error
  }
}
