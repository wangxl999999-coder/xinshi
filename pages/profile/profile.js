const app = getApp();

Page({
  data: {
    userInfo: null,
    isLoggedIn: false,
    favorites: [],
    showFavorites: false
  },

  onLoad: function () {
    this.checkLoginStatus();
  },

  onShow: function () {
    this.checkLoginStatus();
    this.loadFavorites();
  },

  checkLoginStatus: function () {
    this.setData({
      userInfo: app.globalData.userInfo,
      isLoggedIn: app.globalData.isLoggedIn
    });
  },

  loadFavorites: function () {
    const favorites = app.getFavoritesList();
    this.setData({
      favorites: favorites,
      showFavorites: favorites.length > 0
    });
  },

  handleLogin: function () {
    const that = this;
    
    wx.getUserProfile({
      desc: '用于完善用户资料',
      success: function (res) {
        const userInfo = {
          ...res.userInfo,
          openId: 'user_' + Date.now()
        };
        
        const success = app.login(userInfo);
        
        if (success) {
          that.setData({
            userInfo: userInfo,
            isLoggedIn: true
          });
          
          wx.showToast({
            title: '登录成功',
            icon: 'success',
            duration: 2000
          });
        } else {
          wx.showToast({
            title: '登录失败',
            icon: 'none',
            duration: 2000
          });
        }
      },
      fail: function () {
        wx.showToast({
          title: '授权失败',
          icon: 'none',
          duration: 2000
        });
      }
    });
  },

  handleLogout: function () {
    wx.showModal({
      title: '提示',
      content: '确定要退出登录吗？',
      success: function (res) {
        if (res.confirm) {
          const success = app.logout();
          
          if (success) {
            wx.showToast({
              title: '已退出登录',
              icon: 'success',
              duration: 2000
            });
          }
        }
      }
    });
  },

  goToFavorites: function () {
    if (!this.data.isLoggedIn) {
      wx.showToast({
        title: '请先登录',
        icon: 'none',
        duration: 2000
      });
      return;
    }
    
    this.loadFavorites();
  },

  removeFavorite: function (e) {
    const secretId = e.currentTarget.dataset.id;
    const that = this;
    
    wx.showModal({
      title: '提示',
      content: '确定要取消收藏吗？',
      success: function (res) {
        if (res.confirm) {
          app.toggleFavorite(secretId);
          that.loadFavorites();
          
          wx.showToast({
            title: '已取消收藏',
            icon: 'success',
            duration: 1500
          });
        }
      }
    });
  },

  getCategoryClass: function (category) {
    const classMap = {
      '工作': 'tag-work',
      '学习': 'tag-study',
      '社交': 'tag-social',
      '健康': 'tag-health',
      '情感': 'tag-emotion',
      '其他': 'tag-other'
    };
    return classMap[category] || 'tag-other';
  }
});