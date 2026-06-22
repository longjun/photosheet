import type { LayoutTemplate } from '../types/layout'

export const schoolPortfolio: LayoutTemplate = {
  id: 'school-portfolio-a4',
  name: '评价手册照片模板',
  paper: { width: 210, height: 297 },
  slots: [
    { id: 'life', name: '生活照', x: 10, y: 17.5, width: 110, height: 110, shape: 'circle' },
    { id: 'art-1', name: '美术作品 1', x: 135, y: 17.5, width: 65, height: 51, shape: 'rectangle' },
    { id: 'art-2', name: '美术作品 2', x: 135, y: 75.5, width: 65, height: 51, shape: 'rectangle' },
    { id: 'music-1', name: '音乐活动 1', x: 135, y: 133.5, width: 65, height: 51, shape: 'rectangle' },
    { id: 'music-2', name: '音乐活动 2', x: 135, y: 191.5, width: 65, height: 51, shape: 'rectangle' },
    { id: 'project', name: '项目活动', x: 20, y: 137.5, width: 90, height: 80, shape: 'rectangle' },
    { id: 'labor', name: '劳动教育', x: 40, y: 227.5, width: 50, height: 45, shape: 'rectangle' },
  ],
}
