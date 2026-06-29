import { contextBridge, ipcRenderer } from 'electron'
import type { ElectronAPI } from '../src/types/index'

const api: ElectronAPI = {
  history: {
    getAll: () => ipcRenderer.invoke('history:getAll'),
    add: (entry) => ipcRenderer.invoke('history:add', entry),
    clear: () => ipcRenderer.invoke('history:clear'),
    remove: (id) => ipcRenderer.invoke('history:remove', id),
  },
  theme: {
    get: () => ipcRenderer.invoke('theme:get'),
    set: (theme) => ipcRenderer.invoke('theme:set', theme),
  },
  window: {
    minimize: () => ipcRenderer.send('window:minimize'),
    maximize: () => ipcRenderer.send('window:maximize'),
    close: () => ipcRenderer.send('window:close'),
  },
}

contextBridge.exposeInMainWorld('electronAPI', api)
