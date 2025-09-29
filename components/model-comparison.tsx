"use client"

import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, AlertTriangle, Zap, Clock } from "lucide-react"

const modelPerformance = [
  {
    model: "RandomForest v2.1",
    accuracy: 94.2,
    precision: 93.8,
    recall: 94.6,
    f1Score: 94.2,
    inferenceTime: 45,
    status: "production",
    deployed: "2024-01-15",
  },
  {
    model: "XGBoost v1.8",
    accuracy: 92.7,
    precision: 91.9,
    recall: 93.5,
    f1Score: 92.7,
    inferenceTime: 38,
    status: "staging",
    deployed: "2024-01-10",
  },
  {
    model: "1D-CNN v3.0",
    accuracy: 96.1,
    precision: 95.8,
    recall: 96.4,
    f1Score: 96.1,
    inferenceTime: 120,
    status: "experimental",
    deployed: "2024-01-20",
  },
  {
    model: "Ensemble v1.2",
    accuracy: 95.3,
    precision: 94.9,
    recall: 95.7,
    f1Score: 95.3,
    inferenceTime: 85,
    status: "candidate",
    deployed: "2024-01-18",
  },
]

const performanceHistory = [
  { month: "Oct", randomForest: 93.1, xgboost: 91.8, cnn: 95.2, ensemble: 94.1 },
  { month: "Nov", randomForest: 93.7, xgboost: 92.1, cnn: 95.6, ensemble: 94.8 },
  { month: "Dec", randomForest: 94.0, xgboost: 92.4, cnn: 95.9, ensemble: 95.1 },
  { month: "Jan", randomForest: 94.2, xgboost: 92.7, cnn: 96.1, ensemble: 95.3 },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "production":
      return "bg-chart-3/20 text-chart-3"
    case "staging":
      return "bg-chart-2/20 text-chart-2"
    case "experimental":
      return "bg-chart-5/20 text-chart-5"
    case "candidate":
      return "bg-chart-1/20 text-chart-1"
    default:
      return "bg-secondary text-secondary-foreground"
  }
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case "production":
      return <CheckCircle className="h-3 w-3" />
    case "staging":
      return <Zap className="h-3 w-3" />
    case "experimental":
      return <AlertTriangle className="h-3 w-3" />
    case "candidate":
      return <Clock className="h-3 w-3" />
    default:
      return null
  }
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-popover border border-border rounded-lg p-3 shadow-lg">
        <p className="text-sm font-medium text-popover-foreground mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-sm" style={{ color: entry.color }}>
            {`${entry.name}: ${entry.value.toFixed(1)}%`}
          </p>
        ))}
      </div>
    )
  }
  return null
}

export function ModelComparison() {
  return (
    <div className="space-y-6">
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground">Model Registry</CardTitle>
          <CardDescription>Performance comparison of different ML models</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {modelPerformance.map((model, index) => (
              <div key={index} className="p-4 rounded-lg bg-accent/30 border border-border/50">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <h4 className="font-semibold text-card-foreground">{model.model}</h4>
                    <Badge className={getStatusColor(model.status)}>
                      {getStatusIcon(model.status)}
                      <span className="ml-1 capitalize">{model.status}</span>
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground">Deployed: {model.deployed}</div>
                </div>

                <div className="grid gap-4 md:grid-cols-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Accuracy</span>
                      <span className="font-medium text-card-foreground">{model.accuracy}%</span>
                    </div>
                    <Progress value={model.accuracy} className="h-2" />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Precision</span>
                      <span className="font-medium text-card-foreground">{model.precision}%</span>
                    </div>
                    <Progress value={model.precision} className="h-2" />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Recall</span>
                      <span className="font-medium text-card-foreground">{model.recall}%</span>
                    </div>
                    <Progress value={model.recall} className="h-2" />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Inference Time</span>
                      <span className="font-medium text-card-foreground">{model.inferenceTime}ms</span>
                    </div>
                    <Progress value={Math.min((200 - model.inferenceTime) / 2, 100)} className="h-2" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground">Performance Trends</CardTitle>
          <CardDescription>Model accuracy over time</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  domain={[90, 97]}
                  label={{ value: "Accuracy (%)", angle: -90, position: "insideLeft" }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey="randomForest"
                  stroke="hsl(var(--chart-1))"
                  strokeWidth={2}
                  name="RandomForest"
                  dot={{ fill: "hsl(var(--chart-1))", strokeWidth: 2, r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="xgboost"
                  stroke="hsl(var(--chart-2))"
                  strokeWidth={2}
                  name="XGBoost"
                  dot={{ fill: "hsl(var(--chart-2))", strokeWidth: 2, r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="cnn"
                  stroke="hsl(var(--chart-3))"
                  strokeWidth={2}
                  name="1D-CNN"
                  dot={{ fill: "hsl(var(--chart-3))", strokeWidth: 2, r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="ensemble"
                  stroke="hsl(var(--chart-4))"
                  strokeWidth={2}
                  name="Ensemble"
                  dot={{ fill: "hsl(var(--chart-4))", strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
