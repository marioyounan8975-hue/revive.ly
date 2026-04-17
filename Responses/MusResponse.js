class MusResponse {
  constructor(code, msg, desc, hasError, needCaptcha, result, success, timestamp) {
    this.code = String(code);
    this.msg = msg;
    this.desc = desc;
    this.hasError = Boolean(hasError);
    this.needCaptcha = Boolean(needCaptcha);
    this.result = result;
    this.success = Boolean(success);
    this.timestamp = timestamp;
  }

  toObject() {
    return {
      code: this.code,
      msg: this.msg,
      desc: this.desc,
      hasError: this.hasError,
      needCaptcha: this.needCaptcha,
      result: this.result,
      success: this.success,
      timestamp: this.timestamp
    };
  }
}

module.exports = MusResponse;
