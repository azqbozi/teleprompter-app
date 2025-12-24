import { useState, useEffect, useRef, useCallback } from 'react'
import {
  Container,
  Box,
  Typography,
  TextField,
  Slider,
  Button,
  Switch,
  FormControlLabel,
  Stack,
  Paper,
} from '@mui/material'
import { Play, Pause, FlipHorizontal, Maximize } from 'lucide-react'

// 本地存储 key
const STORAGE_KEY = 'pure-prompter-script'

function App() {
  // 脚本内容
  const [script, setScript] = useState(() => {
    return localStorage.getItem(STORAGE_KEY) || ''
  })

  // 设置项
  const [fontSize, setFontSize] = useState(48)
  const [speed, setSpeed] = useState(5)
  const [isMirrored, setIsMirrored] = useState(false)

  // 提词模式状态
  const [isPrompterMode, setIsPrompterMode] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [countdown, setCountdown] = useState(0)

  // 滚动相关
  const prompterRef = useRef(null)
  const scrollPositionRef = useRef(0)
  const animationRef = useRef(null)

  // 保存脚本到 localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, script)
  }, [script])

  // 滚动引擎
  useEffect(() => {
    if (!isPrompterMode || !isPlaying || countdown > 0) {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
      return
    }

    const scrollStep = () => {
      if (prompterRef.current) {
        scrollPositionRef.current += speed * 0.5
        prompterRef.current.style.transform = `translateY(-${scrollPositionRef.current}px)`

        // 检查是否滚动到底部
        const textHeight = prompterRef.current.scrollHeight
        if (scrollPositionRef.current < textHeight) {
          animationRef.current = requestAnimationFrame(scrollStep)
        } else {
          setIsPlaying(false)
        }
      }
    }

    animationRef.current = requestAnimationFrame(scrollStep)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [isPrompterMode, isPlaying, speed, countdown])

  // 倒计时
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1)
        if (countdown === 1) {
          setIsPlaying(true)
        }
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [countdown])

  // 开始提词
  const handleStartPrompting = useCallback(() => {
    if (!script.trim()) return
    setIsPrompterMode(true)
    scrollPositionRef.current = 0
    setCountdown(3)
  }, [script])

  // 退出提词模式
  const handleExitPrompting = useCallback(() => {
    setIsPrompterMode(false)
    setIsPlaying(false)
    setCountdown(0)
    scrollPositionRef.current = 0
  }, [])

  // 播放/暂停切换
  const togglePlayPause = useCallback(() => {
    setIsPlaying((prev) => !prev)
  }, [])

  // 全屏切换
  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
    } else {
      document.exitFullscreen()
    }
  }, [])

  // 键盘快捷键
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isPrompterMode) return

      switch (e.code) {
        case 'Space':
          e.preventDefault()
          togglePlayPause()
          break
        case 'Escape':
          handleExitPrompting()
          break
        case 'ArrowUp':
          e.preventDefault()
          setSpeed((prev) => Math.min(prev + 1, 10))
          break
        case 'ArrowDown':
          e.preventDefault()
          setSpeed((prev) => Math.max(prev - 1, 1))
          break
        default:
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isPrompterMode, togglePlayPause, handleExitPrompting])

  // 提词模式视图
  if (isPrompterMode) {
    return (
      <>
        {/* 倒计时 */}
        {countdown > 0 && (
          <Box className="countdown-overlay">
            <Typography className="countdown-number">{countdown}</Typography>
          </Box>
        )}

        {/* 阅读辅助线 */}
        <Box className="reading-guide" />

        {/* 提词器内容 */}
        <Box className="prompter-view" onClick={togglePlayPause}>
          <Box
            ref={prompterRef}
            className={`prompter-text ${isMirrored ? 'mirrored' : ''}`}
            sx={{ fontSize: `${fontSize}px` }}
          >
            {script.split('\n').map((line, index) => (
              <Typography
                key={index}
                sx={{
                  fontSize: 'inherit',
                  lineHeight: 1.6,
                  mb: 2,
                  minHeight: '1em',
                }}
              >
                {line || '\u00A0'}
              </Typography>
            ))}
          </Box>
        </Box>

        {/* 控制提示 */}
        <Box
          sx={{
            position: 'fixed',
            bottom: 20,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 150,
            opacity: 0.5,
            display: 'flex',
            gap: 2,
          }}
        >
          <Typography variant="caption" sx={{ color: '#00D1FF' }}>
            空格: {isPlaying ? '暂停' : '播放'} | ↑↓: 调速 | ESC: 退出
          </Typography>
        </Box>
      </>
    )
  }

  // 编辑模式视图
  return (
    <>
      {/* 顶部装饰栏 */}
      <Box className="top-accent-bar" />

      <Container maxWidth="md" sx={{ pt: 4, pb: 4 }}>
        {/* 标题区域 */}
        <Box sx={{ width: '90vw', maxWidth: 800, mx: 'auto', mb: 3 }}>
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '18px', sm: '20px' },
              fontWeight: 700,
              color: '#FFFFFF',
              textAlign: 'center',
              letterSpacing: '0.1em',
            }}
          >
            PURE PROMPTER
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: '#E0E0E0',
              textAlign: 'center',
              mt: 1,
              fontSize: '14px',
            }}
          >
            输入或粘贴您的演讲稿，然后开始提词
          </Typography>
        </Box>

        {/* 脚本编辑区 */}
        <Box sx={{ width: '90vw', maxWidth: 800, mx: 'auto', mb: 3 }}>
          <TextField
            multiline
            fullWidth
            placeholder="在此输入或粘贴您的演讲稿..."
            value={script}
            onChange={(e) => setScript(e.target.value)}
            sx={{
              '& .MuiInputBase-root': {
                height: '40vh',
                alignItems: 'flex-start',
                overflow: 'auto',
              },
              '& .MuiInputBase-input': {
                fontSize: `${fontSize}px`,
                lineHeight: 1.6,
                color: '#FFFFFF',
                transition: 'font-size 0.15s ease',
                overflow: 'auto !important',
              },
            }}
          />
        </Box>

        {/* 设置面板 */}
        <Paper
          elevation={0}
          sx={{
            width: '90vw',
            maxWidth: 800,
            mx: 'auto',
            mb: 3,
            p: 3,
            backgroundColor: '#1A1A1A',
            borderRadius: 2,
          }}
        >
          <Stack spacing={3}>
            {/* 字体大小 & 滚动速度 */}
            <Stack direction="row" spacing={4} flexWrap="wrap" useFlexGap>
              <Box sx={{ flex: 1, minWidth: 180 }}>
                <Typography
                  variant="body2"
                  sx={{ color: '#FFFFFF', mb: 1, fontWeight: 600 }}
                >
                  字体大小: {fontSize}px
                </Typography>
                <Slider
                  value={fontSize}
                  onChange={(_, value) => setFontSize(value)}
                  min={20}
                  max={150}
                />
              </Box>

              <Box sx={{ flex: 1, minWidth: 180 }}>
                <Typography
                  variant="body2"
                  sx={{ color: '#FFFFFF', mb: 1, fontWeight: 600 }}
                >
                  滚动速度: {speed}
                </Typography>
                <Slider
                  value={speed}
                  onChange={(_, value) => setSpeed(value)}
                  min={1}
                  max={10}
                  step={1}
                  marks
                />
              </Box>
            </Stack>

            {/* 功能开关行 */}
            <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
              <Button
                variant="outlined"
                startIcon={<FlipHorizontal size={18} />}
                onClick={() => setIsMirrored(!isMirrored)}
                sx={{
                  borderColor: isMirrored ? '#00D1FF' : '#333333',
                  color: isMirrored ? '#00D1FF' : '#FFFFFF',
                  '&:hover': {
                    borderColor: '#00D1FF',
                  },
                }}
              >
                镜像模式
              </Button>

              <Button
                variant="outlined"
                startIcon={<Maximize size={18} />}
                onClick={toggleFullscreen}
                sx={{
                  borderColor: '#333333',
                  color: '#FFFFFF',
                  '&:hover': {
                    borderColor: '#00D1FF',
                  },
                }}
              >
                全屏
              </Button>
            </Stack>

            {/* 快捷键说明 */}
            <Box
              sx={{
                mt: 2,
                pt: 2,
                borderTop: '1px solid #333333',
              }}
            >
              <Typography
                variant="body2"
                sx={{ color: '#888888', fontSize: '12px', mb: 1, fontWeight: 600 }}
              >
                提词模式快捷键
              </Typography>
              <Typography
                variant="caption"
                sx={{ color: '#666666', display: 'block', lineHeight: 1.8 }}
              >
                空格键：播放 / 暂停 &nbsp;|&nbsp; ↑↓ 方向键：调节速度 &nbsp;|&nbsp; ESC：退出提词
              </Typography>
            </Box>
          </Stack>
        </Paper>

        {/* 开始提词按钮 */}
        <Box sx={{ width: '90vw', maxWidth: 800, mx: 'auto' }}>
          <Button
            variant="contained"
            fullWidth
            size="large"
            startIcon={<Play size={24} />}
            onClick={handleStartPrompting}
            disabled={!script.trim()}
            sx={{
              height: 60,
              fontSize: '18px',
              fontWeight: 700,
            }}
          >
            开始提词
          </Button>
        </Box>
      </Container>
    </>
  )
}

export default App
