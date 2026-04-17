class UserProfile {
  constructor({
    id,
    userId,
    userIdBid,
    nickname,
    displayName,
    userHandle,
    iconUrl,
    bio,
    countryCode,
    languageCode,
    email,
    followsAmount,
    fansAmount,
    musicalLikedNum,
    likesNum
  }) {
    this.id = id;
    this.userId = userId;
    this.userIdBid = userIdBid;
    this.isEmailVerified = true;
    this.nickname = nickname;
    this.displayName = displayName;
    this.iconUrl = iconUrl;
    this.isFeatured = false;
    this.isPrivateAccount = false;
    this.addFriendWithoutConfirmation = false;
    this.userDescription = bio;
    this.isDisabled = false;
    this.userHandle = userHandle;
    this.insertTime = 0;
    this.followsAmount = followsAmount;
    this.fansAmount = fansAmount;
    this.publicMusicalNum = 0;
    this.privateMusicalNum = 0;
    this.musicalLikedNum = musicalLikedNum;
    this.likesNum = likesNum;
    this.countryCode = countryCode;
    this.languageCode = languageCode;
    this.timezone = 'UTC';
    this.email = email;
  }

  toObject() {
    return { ...this };
  }
}

class UserLoginResult {
  constructor(userProfile, isLogin) {
    this.userProfile = userProfile.toObject();
    this.isLogin = Boolean(isLogin);
  }

  toObject() {
    return {
      userProfile: this.userProfile,
      isLogin: this.isLogin
    };
  }
}

module.exports = {
  UserProfile,
  UserLoginResult
};
