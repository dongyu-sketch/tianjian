"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
  CloudRain,
  Thermometer,
  AlertTriangle,
  Activity,
  BarChart3,
  MapPin,
  Waves,
  Shield,
  Zap,
  TrendingUp,
} from "lucide-react"

// 监测点数据类型
interface MonitoringPoint {
  id: string
  name: string
  type: "water_level" | "rainfall" | "weather" | "dam_safety" | "flow"
  position: { x: number; y: number }
  status: "normal" | "warning" | "danger"
  value: number
  unit: string
  lastUpdate: string
}

// 模拟监测点数据
const monitoringPoints: MonitoringPoint[] = [
  {
    id: "1",
    name: "主坝水位站",
    type: "water_level",
    position: { x: 45, y: 85 },
    status: "normal",
    value: 1245.6,
    unit: "m",
    lastUpdate: "2分钟前",
  },
  {
    id: "2",
    name: "副坝水位站",
    type: "water_level",
    position: { x: 55, y: 80 },
    status: "normal",
    value: 1244.8,
    unit: "m",
    lastUpdate: "1分钟前",
  },
  {
    id: "3",
    name: "库尾水位站",
    type: "water_level",
    position: { x: 50, y: 25 },
    status: "warning",
    value: 1243.2,
    unit: "m",
    lastUpdate: "3分钟前",
  },
  {
    id: "4",
    name: "入库口水位站",
    type: "water_level",
    position: { x: 48, y: 15 },
    status: "normal",
    value: 1242.1,
    unit: "m",
    lastUpdate: "2分钟前",
  },

  {
    id: "5",
    name: "坝区雨量站",
    type: "rainfall",
    position: { x: 40, y: 90 },
    status: "normal",
    value: 2.5,
    unit: "mm/h",
    lastUpdate: "1分钟前",
  },
  {
    id: "6",
    name: "上游雨量站",
    type: "rainfall",
    position: { x: 45, y: 20 },
    status: "warning",
    value: 8.2,
    unit: "mm/h",
    lastUpdate: "2分钟前",
  },
  {
    id: "7",
    name: "左岸雨量站",
    type: "rainfall",
    position: { x: 25, y: 50 },
    status: "normal",
    value: 1.8,
    unit: "mm/h",
    lastUpdate: "3分钟前",
  },
  {
    id: "8",
    name: "右岸雨量站",
    type: "rainfall",
    position: { x: 75, y: 55 },
    status: "normal",
    value: 3.1,
    unit: "mm/h",
    lastUpdate: "1分钟前",
  },
  {
    id: "9",
    name: "库区雨量站",
    type: "rainfall",
    position: { x: 52, y: 40 },
    status: "normal",
    value: 4.2,
    unit: "mm/h",
    lastUpdate: "2分钟前",
  },

  {
    id: "10",
    name: "坝顶气象站",
    type: "weather",
    position: { x: 50, y: 88 },
    status: "normal",
    value: 15.2,
    unit: "°C",
    lastUpdate: "1分钟前",
  },
  {
    id: "11",
    name: "库区气象站",
    type: "weather",
    position: { x: 48, y: 35 },
    status: "normal",
    value: 14.8,
    unit: "°C",
    lastUpdate: "2分钟前",
  },

  {
    id: "12",
    name: "坝体变形监测",
    type: "dam_safety",
    position: { x: 48, y: 82 },
    status: "normal",
    value: 0.8,
    unit: "mm",
    lastUpdate: "5分钟前",
  },
  {
    id: "13",
    name: "渗流监测",
    type: "dam_safety",
    position: { x: 52, y: 85 },
    status: "normal",
    value: 12.5,
    unit: "L/min",
    lastUpdate: "3分钟前",
  },

  {
    id: "14",
    name: "入库流量站",
    type: "flow",
    position: { x: 50, y: 10 },
    status: "warning",
    value: 125.6,
    unit: "m³/s",
    lastUpdate: "1分钟前",
  },
  {
    id: "15",
    name: "出库流量站",
    type: "flow",
    position: { x: 50, y: 95 },
    status: "normal",
    value: 85.2,
    unit: "m³/s",
    lastUpdate: "2分钟前",
  },
]

// 获取监测点图标
const getMonitoringIcon = (type: string) => {
  switch (type) {
    case "water_level":
      return <Waves className="w-4 h-4" />
    case "rainfall":
      return <CloudRain className="w-4 h-4" />
    case "weather":
      return <Thermometer className="w-4 h-4" />
    case "dam_safety":
      return <Shield className="w-4 h-4" />
    case "flow":
      return <Activity className="w-4 h-4" />
    default:
      return <MapPin className="w-4 h-4" />
  }
}

// 获取状态颜色
const getStatusColor = (status: string) => {
  switch (status) {
    case "normal":
      return "bg-green-500"
    case "warning":
      return "bg-yellow-500"
    case "danger":
      return "bg-red-500"
    default:
      return "bg-gray-500"
  }
}

export default function DigitalTwinDashboard() {
  const [selectedPoint, setSelectedPoint] = useState<MonitoringPoint | null>(null)
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  // 统计数据
  const totalPoints = monitoringPoints.length
  const normalPoints = monitoringPoints.filter((p) => p.status === "normal").length
  const warningPoints = monitoringPoints.filter((p) => p.status === "warning").length
  const dangerPoints = monitoringPoints.filter((p) => p.status === "danger").length

  return (
    <div className="min-h-screen bg-slate-50 p-4">
      {/* 顶部标题栏 */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">石门水库数字孪生灌区管理平台</h1>
            <p className="text-slate-600 mt-1">第二师38团 · 智能水资源管理系统</p>
          </div>
          <div className="text-right">
            <div className="text-lg font-semibold text-slate-800">{currentTime.toLocaleString("zh-CN")}</div>
            <div className="text-sm text-slate-600">实时监测中</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* 左侧主要内容区 */}
        <div className="xl:col-span-3 space-y-6">
          {/* 监测概览卡片 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600">监测点总数</p>
                    <p className="text-2xl font-bold text-slate-800">{totalPoints}</p>
                  </div>
                  <MapPin className="w-8 h-8 text-blue-500" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600">正常运行</p>
                    <p className="text-2xl font-bold text-green-600">{normalPoints}</p>
                  </div>
                  <Activity className="w-8 h-8 text-green-500" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600">预警状态</p>
                    <p className="text-2xl font-bold text-yellow-600">{warningPoints}</p>
                  </div>
                  <AlertTriangle className="w-8 h-8 text-yellow-500" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600">系统健康度</p>
                    <p className="text-2xl font-bold text-blue-600">98%</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-blue-500" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 主要地图区域 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                石门水库监测点分布图
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative w-full h-[600px] bg-slate-100 rounded-lg overflow-hidden">
                {/* 水库底图 */}
                <img src="/images/reservoir.png" alt="石门水库卫星图" className="w-full h-full object-cover" />

                {/* 监测点标记 */}
                {monitoringPoints.map((point) => (
                  <div
                    key={point.id}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                    style={{
                      left: `${point.position.x}%`,
                      top: `${point.position.y}%`,
                    }}
                    onClick={() => setSelectedPoint(point)}
                  >
                    <div
                      className={`w-6 h-6 rounded-full ${getStatusColor(point.status)} flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform`}
                    >
                      {getMonitoringIcon(point.type)}
                    </div>
                    <div className="absolute top-8 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded shadow-md text-xs whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity">
                      {point.name}
                    </div>
                  </div>
                ))}

                {/* 图例 */}
                <div className="absolute bottom-4 left-4 bg-white p-3 rounded-lg shadow-lg">
                  <h4 className="font-semibold text-sm mb-2">监测点类型</h4>
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center gap-2">
                      <Waves className="w-3 h-3 text-blue-500" />
                      <span>水位站</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CloudRain className="w-3 h-3 text-blue-500" />
                      <span>雨量站</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Thermometer className="w-3 h-3 text-orange-500" />
                      <span>气象站</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Shield className="w-3 h-3 text-green-500" />
                      <span>安全监测</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Activity className="w-3 h-3 text-purple-500" />
                      <span>流量站</span>
                    </div>
                  </div>
                </div>

                {/* 状态图例 */}
                <div className="absolute bottom-4 right-4 bg-white p-3 rounded-lg shadow-lg">
                  <h4 className="font-semibold text-sm mb-2">运行状态</h4>
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      <span>正常</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <span>预警</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <span>危险</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 右侧信息面板 */}
        <div className="space-y-6">
          {/* 选中监测点详情 */}
          {selectedPoint && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {getMonitoringIcon(selectedPoint.type)}
                  监测点详情
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold">{selectedPoint.name}</h3>
                  <Badge
                    variant={
                      selectedPoint.status === "normal"
                        ? "default"
                        : selectedPoint.status === "warning"
                          ? "secondary"
                          : "destructive"
                    }
                  >
                    {selectedPoint.status === "normal" ? "正常" : selectedPoint.status === "warning" ? "预警" : "危险"}
                  </Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-slate-600">当前数值</span>
                    <span className="font-semibold">
                      {selectedPoint.value} {selectedPoint.unit}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-slate-600">更新时间</span>
                    <span className="text-sm">{selectedPoint.lastUpdate}</span>
                  </div>
                </div>
                <Button className="w-full" onClick={() => setSelectedPoint(null)}>
                  关闭详情
                </Button>
              </CardContent>
            </Card>
          )}

          {/* 实时预警 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-yellow-500" />
                实时预警
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <CloudRain className="w-4 h-4 text-yellow-600" />
                  <span className="font-semibold text-yellow-800">降雨预警</span>
                </div>
                <p className="text-sm text-yellow-700">上游雨量站监测到强降雨，预计未来6小时入库流量将增加</p>
              </div>

              <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <Waves className="w-4 h-4 text-blue-600" />
                  <span className="font-semibold text-blue-800">水位提醒</span>
                </div>
                <p className="text-sm text-blue-700">库尾水位站水位略有上升，建议关注后续变化</p>
              </div>
            </CardContent>
          </Card>

          {/* 智能分析 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                智能分析
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>来水量预测准确率</span>
                  <span>95%</span>
                </div>
                <Progress value={95} className="h-2" />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>调度方案优化度</span>
                  <span>88%</span>
                </div>
                <Progress value={88} className="h-2" />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>风险预警覆盖率</span>
                  <span>100%</span>
                </div>
                <Progress value={100} className="h-2" />
              </div>
            </CardContent>
          </Card>

          {/* 系统状态 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5" />
                系统状态
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm">数据采集</span>
                <Badge variant="default">正常</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">模型计算</span>
                <Badge variant="default">运行中</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">预警系统</span>
                <Badge variant="default">激活</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">通信网络</span>
                <Badge variant="default">稳定</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
