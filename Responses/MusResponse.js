class MusResponse {
  constructor(code, msg, msgDesc, isError, hasMore, data, success, serverTime) {
    this.code = code;
    this.msg = msg;
    this.msgDesc = msgDesc;
    this.isError = isError;
    this.hasMore = hasMore;
    this.data = data;
    this.success = success;
    this.serverTime = serverTime;
  }

  toObject() {
    return {
      code: this.code,
      msg: this.msg,
      msg_desc: this.msgDesc,
      is_error: this.isError,
      has_more: this.hasMore,
      data: this.data,
      success: this.success,
      server_time: this.serverTime,
    };
  }
}

module.exports = MusResponse;
