import { app, BrowserWindow, ipcMain, Menu, shell } from 'electron'

// ponytail: disable GPU to avoid crash on systems with broken GPU drivers
app.disableHardwareAcceleration()
import { join } from 'path'
import Store from 'electron-store'
import type { HistoryEntry } from '../types/index'

const store = new Store<{
  history: HistoryEntry[]
  theme: 'dark' | 'light'
}>({
  defaults: { history: [], theme: 'dark' }
})

let win: BrowserWindow | null = null

function createWindow() {
  const isMac = process.platform === 'darwin'

  win = new BrowserWindow({
    width: 380,
    height: 660,
    minWidth: 340,
    minHeight: 580,
    frame: false,
    titleBarStyle: isMac ? 'hidden' : 'default',
    ...(isMac ? { trafficLightPosition: { x: 12, y: 14 } } : {}),
    show: false,
    backgroundColor: '#111827',
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  })

  win.once('ready-to-show', () => {
    win?.show()
    win?.center()
  })

  win.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url)
    return { action: 'deny' }
  })

  if (process.env.VITE_DEV_SERVER_URL) {
    win.loadURL(process.env.VITE_DEV_SERVER_URL)
  } else {
    win.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

app.whenReady().then(() => {
  if (process.platform !== 'darwin') {
    Menu.setApplicationMenu(null)
  }

  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})

// IPC: history
ipcMain.handle('history:getAll', () => store.get('history', []))

ipcMain.handle('history:add', (_e, entry: HistoryEntry) => {
  const history = store.get('history', [])
  store.set('history', [entry, ...history].slice(0, 200))
})

ipcMain.handle('history:clear', () => store.set('history', []))

ipcMain.handle('history:remove', (_e, id: string) => {
  const history = store.get('history', [])
  store.set('history', history.filter(h => h.id !== id))
})

// IPC: theme
ipcMain.handle('theme:get', () => store.get('theme', 'dark'))
ipcMain.handle('theme:set', (_e, theme: 'dark' | 'light') => store.set('theme', theme))

// IPC: window controls (Linux/Windows)
ipcMain.on('window:minimize', () => win?.minimize())
ipcMain.on('window:maximize', () => win?.isMaximized() ? win.unmaximize() : win?.maximize())
ipcMain.on('window:close', () => win?.close())
