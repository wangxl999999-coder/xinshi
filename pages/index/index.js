const app = getApp();

Page({
  data: {
    content: '',
    maxLength: 200,
    currentLength: 0,
    category: '',
    categories: [
      { value: '工作', label: '工作', icon: '💼' },
      { value: '学习', label: '学习', icon: '📚' },
      { value: '社交', label: '社交', icon: '👥' },
      { value: '健康', label: '健康', icon: '💪' },
      { value: '情感', label: '情感', icon: '💗' },
      { value: '其他', label: '其他', icon: '🌟' }
    ],
    isSubmitting: false,
    showSuccess: false
  },

  onLoad: function () {
    this.initAudio();
  },

  onShow: function () {
    this.setData({
      content: '',
      currentLength: 0,
      category: '',
      showSuccess: false
    });
  },

  initAudio: function () {
    this.bgAudioManager = wx.getBackgroundAudioManager();
    this.bgAudioManager.title = '舒心音乐';
    this.bgAudioManager.epname = '舒心音乐';
    this.bgAudioManager.singer = '未知艺术家';
    this.bgAudioManager.coverImgUrl = '';
    this.bgAudioManager.src = '';
  },

  playSuccessSound: function () {
    try {
      wx.playBackgroundAudio({
        dataUrl: '',
        title: '成功提示音',
        coverImgUrl: ''
      });
    } catch (e) {
      console.log('播放音效失败', e);
    }
  },

  onContentInput: function (e) {
    const content = e.detail.value;
    const currentLength = content.length;
    
    if (currentLength > this.data.maxLength) {
      return;
    }
    
    this.setData({
      content: content,
      currentLength: currentLength
    });
  },

  selectCategory: function (e) {
    const category = e.currentTarget.dataset.value;
    this.setData({
      category: category
    });
  },

  submitSecret: function () {
    const { content, category, isSubmitting } = this.data;
    
    if (isSubmitting) return;
    
    if (!content.trim()) {
      wx.showToast({
        title: '请输入心事内容',
        icon: 'none',
        duration: 2000
      });
      return;
    }
    
    if (!category) {
      wx.showToast({
        title: '请选择心事分类',
        icon: 'none',
        duration: 2000
      });
      return;
    }
    
    this.setData({
      isSubmitting: true
    });
    
    const secret = {
      content: content.trim(),
      category: category,
      userId: app.globalData.userInfo ? app.globalData.userInfo.openId : 'anonymous'
    };
    
    setTimeout(() => {
      const newSecret = app.addSecret(secret);
      
      if (newSecret) {
        this.setData({
          showSuccess: true,
          isSubmitting: false
        });
        
        this.playSuccessSound();
        
        wx.showToast({
          title: '已投入树洞',
          icon: 'success',
          duration: 2000
        });
        
        setTimeout(() => {
          this.setData({
            content: '',
            currentLength: 0,
            category: '',
            showSuccess: false
          });
        }, 2000);
      } else {
        this.setData({
          isSubmitting: false
        });
        
        wx.showToast({
          title: '提交失败，请重试',
          icon: 'none',
          duration: 2000
        });
      }
    }, 1000);
  },

  goToTreeHole: function () {
    wx.switchTab({
      url: '/pages/tree-hole/tree-hole'
    });
  }
});