export class TodoAsync {

  // PROMISE
  getMessage(): Promise<string> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve('Data berjaya diterima!');
      }, 1000);
    });
  }

  // ASYNC / AWAIT
  async showMessage(): Promise<string> {
    const message = await this.getMessage();

    return message;
  }

}