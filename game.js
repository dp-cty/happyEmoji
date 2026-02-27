// 小游戏入口文件
App({
  globalData: {
    userInfo: null,
    bestScore: 0,
    totalGames: 0,
    totalCorrect: 0
  },

  onLaunch() {
    this.loadUserData();
  },

  loadUserData() {
    try {
      const userData = wx.getStorageSync('userData');
      if (userData) {
        this.globalData = {
          ...this.globalData,
          ...userData
        };
      }
    } catch (e) {
      console.error('加载用户数据失败', e);
    }
  },

  saveUserData() {
    try {
      wx.setStorageSync('userData', {
        bestScore: this.globalData.bestScore,
        totalGames: this.globalData.totalGames,
        totalCorrect: this.globalData.totalCorrect
      });
    } catch (e) {
      console.error('保存用户数据失败', e);
    }
  }
})