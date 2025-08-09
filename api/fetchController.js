import { BODY, HEADERS } from "../constants.js";

export class FetchController {
  constructor(bearer, url) {
    this.messageList = [];
    this.BEARER = bearer;
    this.URL = url;
  }

  async sendMessage(message) {
    try {
      const response = await fetch(this.URL, {
        method: "POST",
        headers: {
          ...HEADERS,
          Authorization: `Bearer ${this.BEARER}`,
        },
        body: JSON.stringify({
          ...BODY,
          input_question: message,
          previous_messages: this.messageList,
        }),
      });
      return this._responseProcess(response);
    } catch (err) {
      console.log(err); //if(response.status >= 400){console.log(response.status)}
    }
  }

  async _responseProcess(response) {
    try {
      let final_answer = "";
      const reader = response.body.getReader();
      while (true) {
        const answer = await reader.read();
        if (answer.done) break;
        const decodedAnswer = new TextDecoder("utf-8").decode(answer.value);
        const arrayAnswer = decodedAnswer
          .split("\r\n\r\n")
          .filter((element) => !!element.trim());

        for (let i = 0; i < arrayAnswer.length; i++) {
          try {
            const arrayMatch = arrayAnswer[i].match(/{(.+?)}$/);
            if (!arrayMatch) continue;
            const answerJSON = JSON.parse(arrayMatch[0]);
            final_answer += answerJSON["part_of_final_answer_text"];
          } catch (err) {
            console.log(err);
          }
        }
      }
      return final_answer;
    } catch (err) {
      return err;
    }
  }
}
