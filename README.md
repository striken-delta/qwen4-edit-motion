# qwen4-edit-motion

用 **Remotion** 程序化复刻的一条 30 秒可爱风 motion graphics：演绎「AI（qwen4）在剪辑软件里 30 秒剪完一条视频」的全过程。

参考来源：vibe-motion 社区动效片段（motionface  recording `e3ee409a-50f7-4b4a-af27-288226e47a57`，原标题 `claude_剪视频过程motion`）。本作将其重 branding 为 **qwen4 / qwen4-max**，并以代码逐帧重绘（非录屏、非素材拼接）。

## 画面内容（900 帧 @ 30fps，1280×720）

1. 开场便签：qwen4 剪辑软件 · 小亮代剪
2. 剪辑器 UI 入场：素材 bin / 手机竖屏预览 / 「调整✦」滑杆 / 双轨时间线
3. 红色方块机器人拖素材：开工! → 嗖! → 哐当! → 空色人间! → 已修正 → 撤销! + Ctrl+Z
4. 预览轮播：夜景 → 拉面 → 柴犬 → synthwave
5. 饱和度拉满：红色拉杆箭头 + 「饱和度:拉满」+ 爆表!!
6. 卡点：时间线黄色关键帧三角铺满 + 卡点!
7. 导出：渲染中 99.99% 进度条 → 完成✓
8. 结尾：编辑器淡化 + 手写便签「30 秒剪完, qwen4 / qwen4-max」+ 已发布社交视频（♥10.1w / 💬2333 / 分享）+ 墨镜机器人 + 拿捏了!

## 技术要点

- **帧确定性**：所有动画由 `useCurrentFrame()` + `interpolate`(clamp) / `spring` 驱动；无 CSS 动画、无 `Math.random`、无 `Date.now`、无运行时网络请求。
- **手绘质感**：`roughjs` 以固定 seed 生成面板/滑杆/箭头/播放头的 sketchy 描边，逐帧稳定。
- **字体离线**：LongCang（细手写）/ ZCOOL KuaiLe（粗气泡）/ Caveat（拉丁手写）打包于 `public/fonts/`，`FontGate` 用 `delayRender` 等待字体就绪，渲染不联网。
- **无声**：本作为视觉复刻，不含音轨（参考音频版权归原作者，未纳入本仓库）。

## 运行 / 渲染

```bash
npm install
npm run dev        # Remotion Studio 交互预览
npm run render     # 渲染 out/qwen4-edit.mp4 (h264, 1280x720, 30fps, 30s)
npm run still      # 抽第 450 帧静帧自检
```

## 结构

```
src/
  index.ts          registerRoot
  Root.tsx          Composition QwenEdit (900f/30fps/1280x720)
  QwenEdit.tsx      30 秒节拍编排
  parts.tsx         机器人/气泡/印章/便签/手机预览/滑杆/时间线/顶栏/素材bin/导出框
  rough.tsx         roughjs 手绘图元（固定 seed）
  Fonts.tsx         离线字体加载闸
  theme.ts          配色/字体/时间码
public/fonts/       打包字体
```

## License

代码 MIT。字体各自遵循其 OFL 许可。参考动效的创意归属原作者；本仓库为学习性代码复刻。
