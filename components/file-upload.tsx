"use client"

import { useState, useCallback } from "react"
import { useDropzone } from "react-dropzone"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Upload, FileText, X, CheckCircle, AlertCircle, FileSpreadsheet, Database } from "lucide-react"
import { cn } from "@/lib/utils"

interface FileUploadProps {
  onFileUpload: (file: File, metadata: FileMetadata) => void
  acceptedTypes?: string[]
  maxSize?: number
}

interface FileMetadata {
  name: string
  size: number
  type: string
  rowCount?: number
  columnCount?: number
  dataPreview?: any[]
  isValid: boolean
  errors: string[]
}

export function FileUpload({
  onFileUpload,
  acceptedTypes = [".csv", ".json", ".xlsx"],
  maxSize = 10,
}: FileUploadProps) {
  const [uploadProgress, setUploadProgress] = useState(0)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [fileMetadata, setFileMetadata] = useState<FileMetadata | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)

  const processFile = async (file: File): Promise<FileMetadata> => {
    return new Promise((resolve) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          let data: any[] = []
          let rowCount = 0
          let columnCount = 0
          const errors: string[] = []

          if (file.type === "application/json" || file.name.endsWith(".json")) {
            const jsonData = JSON.parse(e.target?.result as string)
            if (Array.isArray(jsonData)) {
              data = jsonData.slice(0, 5) // Preview first 5 rows
              rowCount = jsonData.length
              columnCount = Object.keys(jsonData[0] || {}).length
            } else {
              errors.push("JSON file must contain an array of objects")
            }
          } else if (file.type === "text/csv" || file.name.endsWith(".csv")) {
            const csvText = e.target?.result as string
            const lines = csvText.split("\n").filter((line) => line.trim())
            if (lines.length > 1) {
              const headers = lines[0].split(",").map((h) => h.trim())
              columnCount = headers.length
              rowCount = lines.length - 1

              // Parse first few rows for preview
              data = lines.slice(1, 6).map((line) => {
                const values = line.split(",").map((v) => v.trim())
                const obj: any = {}
                headers.forEach((header, index) => {
                  obj[header] = values[index] || ""
                })
                return obj
              })

              // Validate required columns
              const requiredColumns = ["rf_signal", "nir_spectrum", "voltammogram"]
              const missingColumns = requiredColumns.filter(
                (col) => !headers.some((h) => h.toLowerCase().includes(col.toLowerCase())),
              )
              if (missingColumns.length > 0) {
                errors.push(`Missing required columns: ${missingColumns.join(", ")}`)
              }
            } else {
              errors.push("CSV file appears to be empty or invalid")
            }
          }

          // Additional validations
          if (rowCount < 10) {
            errors.push("File should contain at least 10 data points for reliable analysis")
          }
          if (columnCount < 3) {
            errors.push("File should contain at least 3 sensor measurement columns")
          }

          resolve({
            name: file.name,
            size: file.size,
            type: file.type,
            rowCount,
            columnCount,
            dataPreview: data,
            isValid: errors.length === 0,
            errors,
          })
        } catch (error) {
          resolve({
            name: file.name,
            size: file.size,
            type: file.type,
            isValid: false,
            errors: ["Failed to parse file: " + (error as Error).message],
          })
        }
      }
      reader.readAsText(file)
    })
  }

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      const file = acceptedFiles[0]
      if (file) {
        setIsUploading(true)
        setUploadedFile(file)

        // Simulate upload progress
        let progress = 0
        const uploadInterval = setInterval(() => {
          progress += 20
          setUploadProgress(progress)
          if (progress >= 100) {
            clearInterval(uploadInterval)
            setIsUploading(false)
            setIsProcessing(true)
          }
        }, 200)

        // Process file after upload completes
        setTimeout(async () => {
          const metadata = await processFile(file)
          setFileMetadata(metadata)
          setIsProcessing(false)
          onFileUpload(file, metadata)
        }, 1500)
      }
    },
    [onFileUpload],
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "text/csv": [".csv"],
      "application/json": [".json"],
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [".xlsx"],
    },
    maxSize: maxSize * 1024 * 1024,
    multiple: false,
  })

  const removeFile = () => {
    setUploadedFile(null)
    setFileMetadata(null)
    setUploadProgress(0)
  }

  const getFileIcon = (fileName: string) => {
    if (fileName.endsWith(".csv")) return <FileSpreadsheet className="h-8 w-8 text-chart-2" />
    if (fileName.endsWith(".json")) return <Database className="h-8 w-8 text-chart-1" />
    if (fileName.endsWith(".xlsx")) return <FileSpreadsheet className="h-8 w-8 text-chart-3" />
    return <FileText className="h-8 w-8 text-primary" />
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground">Upload Sensor Data</CardTitle>
        <CardDescription>Upload CSV, JSON, or Excel files containing RF, NIR, and voltammogram data</CardDescription>
      </CardHeader>
      <CardContent>
        {!uploadedFile ? (
          <div
            {...getRootProps()}
            className={cn(
              "border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors",
              isDragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 hover:bg-accent/50",
            )}
          >
            <input {...getInputProps()} />
            <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-lg font-medium text-card-foreground mb-2">
              {isDragActive ? "Drop the file here" : "Drag & drop sensor data file"}
            </p>
            <p className="text-sm text-muted-foreground mb-4">or click to browse files</p>
            <div className="flex justify-center gap-2 mb-4">
              <Badge variant="outline" className="text-xs">
                CSV
              </Badge>
              <Badge variant="outline" className="text-xs">
                JSON
              </Badge>
              <Badge variant="outline" className="text-xs">
                XLSX
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">Maximum file size: {maxSize}MB</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 bg-accent/50 rounded-lg border">
              {getFileIcon(uploadedFile.name)}
              <div className="flex-1 min-w-0">
                <p className="font-medium text-card-foreground truncate">{uploadedFile.name}</p>
                <p className="text-sm text-muted-foreground">{(uploadedFile.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
              {!isUploading && !isProcessing && (
                <div className="flex items-center gap-2">
                  {fileMetadata?.isValid ? (
                    <CheckCircle className="h-5 w-5 text-chart-3" />
                  ) : (
                    <AlertCircle className="h-5 w-5 text-destructive" />
                  )}
                  <Button variant="ghost" size="sm" onClick={removeFile}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>

            {isUploading && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Uploading...</span>
                  <span className="text-card-foreground">{uploadProgress}%</span>
                </div>
                <Progress value={uploadProgress} className="h-2" />
              </div>
            )}

            {isProcessing && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Processing file...</span>
                  <span className="text-card-foreground">Analyzing</span>
                </div>
                <Progress value={100} className="h-2 animate-pulse" />
              </div>
            )}

            {fileMetadata && !isProcessing && (
              <div className="space-y-4 p-4 bg-background rounded-lg border">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-card-foreground">File Analysis</h4>
                  <Badge
                    className={
                      fileMetadata.isValid ? "bg-chart-3/20 text-chart-3" : "bg-destructive/20 text-destructive"
                    }
                  >
                    {fileMetadata.isValid ? "Valid" : "Issues Found"}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Rows:</span>
                    <span className="ml-2 font-medium text-card-foreground">{fileMetadata.rowCount}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Columns:</span>
                    <span className="ml-2 font-medium text-card-foreground">{fileMetadata.columnCount}</span>
                  </div>
                </div>

                {fileMetadata.errors.length > 0 && (
                  <div className="space-y-2">
                    <h5 className="text-sm font-medium text-destructive">Issues:</h5>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {fileMetadata.errors.map((error, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <AlertCircle className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
                          {error}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {fileMetadata.dataPreview && fileMetadata.dataPreview.length > 0 && (
                  <div className="space-y-2">
                    <h5 className="text-sm font-medium text-card-foreground">Data Preview:</h5>
                    <div className="text-xs font-mono bg-muted p-2 rounded max-h-32 overflow-auto">
                      <pre>{JSON.stringify(fileMetadata.dataPreview[0], null, 2)}</pre>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
