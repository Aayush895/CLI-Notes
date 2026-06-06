export default class ErrorHandling extends Error {
  constructor(code = 'UNKNOWN', message = 'Something went wrong', cause) {
    super(message)
    this.name = 'ErrorHandling'
    this.code = code
    if (cause) this.cause = cause
  }
}
