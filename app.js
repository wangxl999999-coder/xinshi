App({
  globalData: {
    userInfo: null,
    isLoggedIn: false,
    secrets: [],
    favorites: []
  },

  onLaunch: function () {
    this.checkLoginStatus();
    this.loadMockData();
  },

  checkLoginStatus: function () {
    try {
      const userInfo = wx.getStorageSync('userInfo');
      if (userInfo) {
        this.globalData.userInfo = userInfo;
        this.globalData.isLoggedIn = true;
      }
    } catch (e) {
      console.log('获取登录状态失败', e);
    }
  },

  login: function (userInfo) {
    try {
      wx.setStorageSync('userInfo', userInfo);
      this.globalData.userInfo = userInfo;
      this.globalData.isLoggedIn = true;
      return true;
    } catch (e) {
      console.log('登录失败', e);
      return false;
    }
  },

  logout: function () {
    try {
      wx.removeStorageSync('userInfo');
      this.globalData.userInfo = null;
      this.globalData.isLoggedIn = false;
      return true;
    } catch (e) {
      console.log('退出登录失败', e);
      return false;
    }
  },

  loadMockData: function () {
    this.globalData.secrets = [
      {
        id: 1,
        content: "今天工作上遇到了一些困难，感觉压力很大，不过我相信自己能够克服的。",
        category: "工作",
        createTime: "2026-04-25 10:30:00",
        userId: "mock-user-1"
      },
      {
        id: 2,
        content: "考试成绩出来了，比预期的好一些，继续努力！",
        category: "学习",
        createTime: "2026-04-24 15:20:00",
        userId: "mock-user-2"
      },
      {
        id: 3,
        content: "最近和朋友的关系有些微妙，不知道该怎么处理。",
        category: "社交",
        createTime: "2026-04-23 09:15:00",
        userId: "mock-user-3"
      },
      {
        id: 4,
        content: "开始锻炼了，希望能坚持下去，让身体更健康。",
        category: "健康",
        createTime: "2026-04-22 20:45:00",
        userId: "mock-user-4"
      },
      {
        id: 5,
        content: "喜欢一个人，但是不知道该不该表白，心里好纠结。",
        category: "情感",
        createTime: "2026-04-21 18:30:00",
        userId: "mock-user-5"
      },
      {
        id: 6,
        content: "生活中有些小事让我感到很温暖，感恩每一天。",
        category: "其他",
        createTime: "2026-04-20 14:10:00",
        userId: "mock-user-6"
      }
    ];

    try {
      const favorites = wx.getStorageSync('favorites');
      if (favorites) {
        this.globalData.favorites = favorites;
      }
    } catch (e) {
      console.log('加载收藏失败', e);
    }
  },

  addSecret: function (secret) {
    const newSecret = {
      id: this.globalData.secrets.length + 1,
      ...secret,
      createTime: this.formatTime(new Date())
    };
    this.globalData.secrets.unshift(newSecret);
    return newSecret;
  },

  getRandomSecret: function (excludeId = null) {
    let availableSecrets = this.globalData.secrets;
    if (excludeId) {
      availableSecrets = availableSecrets.filter(secret => secret.id !== excludeId);
    }
    
    if (availableSecrets.length === 0) {
      return null;
    }
    
    const randomIndex = Math.floor(Math.random() * availableSecrets.length);
    return availableSecrets[randomIndex];
  },

  toggleFavorite: function (secretId) {
    const index = this.globalData.favorites.indexOf(secretId);
    let isFavorited = false;
    
    if (index > -1) {
      this.globalData.favorites.splice(index, 1);
    } else {
      this.globalData.favorites.push(secretId);
      isFavorited = true;
    }
    
    try {
      wx.setStorageSync('favorites', this.globalData.favorites);
    } catch (e) {
      console.log('保存收藏失败', e);
    }
    
    return isFavorited;
  },

  isFavorited: function (secretId) {
    return this.globalData.favorites.indexOf(secretId) > -1;
  },

  getFavoritesList: function () {
    return this.globalData.secrets.filter(secret => 
      this.globalData.favorites.indexOf(secret.id) > -1
    );
  },

  formatTime: function (date) {
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const hour = date.getHours();
    const minute = date.getMinutes();
    const second = date.getSeconds();

    return [year, month, day].map(this.formatNumber).join('-') + ' ' + 
           [hour, minute, second].map(this.formatNumber).join(':');
  },

  formatNumber: function (n) {
    n = n.toString();
    return n[1] ? n : '0' + n;
  }
});