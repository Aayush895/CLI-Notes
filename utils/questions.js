import {
  ADD_NOTES,
  DELETE_NOTE,
  SEARCH_NOTE,
  VIEW_NOTES,
  EXIT,
} from './constants.js'

export const userQuestions = [
  {
    type: 'rawlist',
    name: 'user_options',
    message: 'What do you want to do?',
    choices: [ADD_NOTES, VIEW_NOTES, SEARCH_NOTE, DELETE_NOTE, EXIT],
  },
]

export const addNotesQuestions = [
  {
    type: 'input',
    name: 'notes_title',
    message: 'Please provide a title for your notes',
  },
  {
    type: 'input',
    name: 'notes_desc',
    message: 'Please provide a description for your notes',
  },
]