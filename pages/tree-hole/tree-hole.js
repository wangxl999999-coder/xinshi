const app = getApp();

Page({
  data: {
    currentSecret: null,
    isLoading: false,
    isFavorited: false,
    showEmpty: false
  },

  onLoad: function () {
    this.loadRandomSecret();
  },

  onShow: function () {
    if (this.data.currentSecret) {
      const isFavorited = app.isFavorited(this.data.currentSecret.id);
      this.setData({
        isFavorited: isFavorited
      });
    }
  },

  loadRandomSecret: function () {
    this.setData({
      isLoading: true
    });

    setTimeout(() => {
      const excludeId = this.data.currentSecret ? this.data.currentSecret.id : null;
      const secret = app.getRandomSecret(excludeId);

      if (secret) {
        const isFavorited = app.isFavorited(secret.id);
        this.setData({
          currentSecret: secret,
          isFavorited: isFavorited,
          isLoading: false,
          showEmpty: false
        });
      } else {
        this.setData({
          showEmpty: true,
          isLoading: false
        });
      }
    }, 500);
  },

  toggleFavorite: function () {
    if (!this.data.currentSecret) return;

    const secretId = this.data.currentSecret.id;
    const isFavorited = app.toggleFavorite(secretId);

    this.setData({
      isFavorited: isFavorited
    });

    wx.showToast({
      title: isFavorited ? '已收藏' : '已取消收藏',
      icon: 'success',
      duration: 1500
    });
  },

  nextSecret: function () {
    this.loadRandomSecret();
  },

  goToWrite: function () {
    wx.switchTab({
      url: '/pages/index/index'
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
  },

  formatDate: function (dateStr) {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const month = date.getMonth() + 1;
    const day = date.getDate();
    return `${month}月${day}日`;
  }
});