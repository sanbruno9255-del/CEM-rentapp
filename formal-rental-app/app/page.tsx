"use client"

import type React from "react"
import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Package, Plus, Search, Eye, Edit, Trash2, Wrench, Download, Upload, Calendar } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface ProjectEquipment {
  equipmentId: string
  quantity: number
  factor: number
  discount: number
  status: "Disponible" | "Reservado" | "En Uso" | "Escasez"
  subleaseProvider?: string // New field for sublease provider
  exceedsAvailability?: boolean // Flag to indicate if quantity exceeds availability
}

interface Project {
  id: string
  projectNumber: string // Added project identification number
  name: string
  client: string
  startDate: string
  endDate: string
  status: "Pendiente" | "Confirmado" | "En Proceso" | "Completado" | "Aprobado" | "Cancelado" // Added Cancelado status
  value: number
  equipment: ProjectEquipment[]
  generalDiscount?: number
}

interface InventoryItem {
  id: string
  name: string
  category: string
  subcategory?: string
  quantity: number
  pricePerDay: number
  type: "bulto" | "serie"
  status: "Disponible" | "Reservado" | "En Uso" | "Escasez"
  description?: string
}

const mockInventory: InventoryItem[] = [
  // Cámaras
  {
    id: "1",
    name: "Cámara Sony FX6",
    category: "Equipos",
    subcategory: "Cámaras",
    quantity: 5,
    pricePerDay: 8500,
    type: "serie",
    status: "Disponible",
  },
  {
    id: "2",
    name: "Cámara RED Komodo",
    category: "Equipos",
    subcategory: "Cámaras",
    quantity: 3,
    pricePerDay: 12000,
    type: "serie",
    status: "Disponible",
  },

  // Accesorios Cámara
  {
    id: "3",
    name: "Filtro Tiffen Soft FX 1/4",
    category: "Equipos",
    subcategory: "Accesorios Cámara",
    quantity: 10,
    pricePerDay: 800,
    type: "bulto",
    status: "Disponible",
  },
  {
    id: "4",
    name: "Filtro Tiffen Glimmer Glass",
    category: "Equipos",
    subcategory: "Accesorios Cámara",
    quantity: 8,
    pricePerDay: 900,
    type: "bulto",
    status: "Reservado",
  },
  {
    id: "5",
    name: "Tifla MB-T12 Clip-On Glass",
    category: "Equipos",
    subcategory: "Accesorios Cámara",
    quantity: 6,
    pricePerDay: 1200,
    type: "bulto",
    status: "Disponible",
  },

  // Ópticas
  {
    id: "6",
    name: "Lente Canon 24-70mm f/2.8",
    category: "Equipos",
    subcategory: "Ópticas",
    quantity: 8,
    pricePerDay: 3500,
    type: "serie",
    status: "Disponible",
  },
  {
    id: "7",
    name: "Lente Zeiss CP.3 85mm",
    category: "Equipos",
    subcategory: "Ópticas",
    quantity: 4,
    pricePerDay: 5500,
    type: "serie",
    status: "En Uso",
  },

  // Monitores
  {
    id: "8",
    name: "Monitor Atomos Ninja V",
    category: "Equipos",
    subcategory: "Monitores",
    quantity: 8,
    pricePerDay: 2800,
    type: "serie",
    status: "Disponible",
  },
  {
    id: "9",
    name: "Monitor SmallHD 702 Touch",
    category: "Equipos",
    subcategory: "Monitores",
    quantity: 5,
    pricePerDay: 3200,
    type: "serie",
    status: "Disponible",
  },

  // Grip
  {
    id: "10",
    name: "Trípode Manfrotto 1030D",
    category: "Equipos",
    subcategory: "Grip",
    quantity: 12,
    pricePerDay: 1200,
    type: "bulto",
    status: "Disponible",
  },
  {
    id: "11",
    name: "Steadicam Pilot",
    category: "Equipos",
    subcategory: "Grip",
    quantity: 3,
    pricePerDay: 4500,
    type: "serie",
    status: "Disponible",
  },

  // Luces
  {
    id: "12",
    name: "LED Panel Aputure 300D",
    category: "Equipos",
    subcategory: "Luces",
    quantity: 10,
    pricePerDay: 2200,
    type: "bulto",
    status: "Disponible",
  },
  {
    id: "13",
    name: "Fresnel Arri 650W",
    category: "Equipos",
    subcategory: "Luces",
    quantity: 8,
    pricePerDay: 1800,
    type: "bulto",
    status: "Disponible",
  },

  // Eléctrico
  {
    id: "14",
    name: "Generador Honda 3000W",
    category: "Equipos",
    subcategory: "Eléctrico",
    quantity: 4,
    pricePerDay: 3000,
    type: "serie",
    status: "Disponible",
  },
  {
    id: "15",
    name: "Cable de Extensión 50m",
    category: "Equipos",
    subcategory: "Eléctrico",
    quantity: 20,
    pricePerDay: 300,
    type: "bulto",
    status: "Disponible",
  },
]

const mockProjects: Project[] = [
  {
    id: "1",
    projectNumber: "PRJ-001", // Added project number
    name: "Comercial Coca Cola",
    client: "Coca Cola Company",
    startDate: "2024-01-15",
    endDate: "2024-01-17",
    status: "En Proceso",
    value: 75000,
    equipment: [
      {
        equipmentId: "1",
        quantity: 2,
        factor: 3,
        discount: 0,
        subleaseProvider: "",
      },
    ],
  },
  {
    id: "2",
    projectNumber: "PRJ-002", // Added project number
    name: "Video Corporativo",
    client: "Tech Solutions",
    startDate: "2024-01-20",
    endDate: "2024-01-22",
    status: "Confirmado",
    value: 45000,
    equipment: [],
  },
  {
    id: "3",
    projectNumber: "PRJ-003", // Added project number
    name: "Sesión de Fotos",
    client: "Fashion Brand",
    startDate: "2024-01-25",
    endDate: "2024-01-26",
    status: "Cancelado", // Added cancelled project example
    value: 25000,
    equipment: [],
  },
]

const getStatusColor = (status: Project["status"] | InventoryItem["status"]) => {
  switch (status) {
    case "Confirmado":
    case "Disponible":
      return "bg-emerald-100 text-emerald-800 border-emerald-200"
    case "Aprobado":
      return "bg-green-100 text-green-800 border-green-200"
    case "En Proceso":
    case "En Uso":
      return "bg-amber-100 text-amber-800 border-amber-200"
    case "Pendiente":
    case "Reservado":
      return "bg-blue-100 text-blue-800 border-blue-200"
    case "Finalizado":
    case "Completado":
      return "bg-gray-100 text-gray-800 border-gray-200"
    case "Cancelado":
      return "bg-red-100 text-red-800 border-red-200"
    case "Escasez":
      return "bg-orange-100 text-orange-800 border-orange-200"
    default:
      return "bg-gray-100 text-gray-800 border-gray-200"
  }
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
  }).format(amount)
}

const calculateProjectValue = (
  equipment: ProjectEquipment[],
  inventory: InventoryItem[],
  days: number,
  generalDiscount = 0,
) => {
  const subtotal = equipment.reduce((total, item) => {
    const inventoryItem = inventory.find((inv) => inv.id === item.equipmentId)
    if (!inventoryItem) return total

    // Only multiply by quantity and factor (jornadas), not by days
    const basePrice = inventoryItem.pricePerDay * item.quantity * item.factor
    const discountAmount = (basePrice * item.discount) / 100
    return total + (basePrice - discountAmount)
  }, 0)

  const generalDiscountAmount = (subtotal * generalDiscount) / 100
  return subtotal - generalDiscountAmount
}

const getEquipmentCategories = (inventory: InventoryItem[]) => {
  const categories: { [key: string]: { [key: string]: InventoryItem[] } } = {}

  inventory.forEach((item) => {
    if (!categories[item.category]) {
      categories[item.category] = {}
    }
    if (!categories[item.category][item.subcategory || "Sin Categoría"]) {
      categories[item.category][item.subcategory || "Sin Categoría"] = []
    }
    categories[item.category][item.subcategory || "Sin Categoría"].push(item)
  })

  return categories
}

const getAvailableEquipmentFromState = (
  equipmentId: string,
  projectStartDate: string,
  projectEndDate: string,
  excludeProjectId?: string,
) => {
  const item = mockInventory.find((inv) => inv.id === equipmentId)
  if (!item) return 0

  let totalReserved = 0

  mockProjects.forEach((project) => {
    if (project.id === excludeProjectId) return
    if (project.status === "Cancelado") return

    const projectStart = new Date(project.startDate)
    const projectEnd = new Date(project.endDate)
    const newStart = new Date(projectStartDate)
    const newEnd = new Date(projectEndDate)

    const hasOverlap = projectStart <= newEnd && projectEnd >= newStart

    if (
      hasOverlap &&
      (project.status === "Aprobado" || project.status === "En Proceso" || project.status === "Confirmado")
    ) {
      const equipmentInProject = project.equipment.find((eq) => eq.equipmentId === equipmentId)
      if (equipmentInProject) {
        totalReserved += equipmentInProject.quantity
      }
    }
  })

  return Math.max(0, item.quantity - totalReserved)
}

const downloadInventoryCSV = () => {
  const headers = ["Nombre", "Categoría", "Subcategoría", "Cantidad", "Precio por Día", "Tipo"]
  const csvContent = [
    headers.join(","),
    ...mockInventory.map((item) =>
      [
        `"${item.name}"`,
        `"${item.category}"`,
        `"${item.subcategory || ""}"`,
        item.quantity,
        item.pricePerDay,
        `"${item.type === "serie" ? "Serializado" : "Por Bulto"}"`,
      ].join(","),
    ),
  ].join("\n")

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
  const link = document.createElement("a")
  const url = URL.createObjectURL(blob)
  link.setAttribute("href", url)
  link.setAttribute("download", "inventario.csv")
  link.style.visibility = "hidden"
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

export default function RentalSystemPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [equipmentSearchTerm, setEquipmentSearchTerm] = useState("")
  const [inventorySearchTerm, setInventorySearchTerm] = useState("") // Added inventory search term
  const [showEquipmentSearch, setShowEquipmentSearch] = useState(false)
  const [selectedEquipmentForSearch, setSelectedEquipmentForSearch] = useState<string | null>(null)
  const [projects, setProjects] = useState<Project[]>(mockProjects)
  const [inventory, setInventory] = useState<InventoryItem[]>(mockInventory)
  const [isNewProjectOpen, setIsNewProjectOpen] = useState(false)
  const [isEditProjectOpen, setIsEditProjectOpen] = useState(false)
  const [isViewProjectOpen, setIsViewProjectOpen] = useState(false)
  const [isEquipmentConfigOpen, setIsEquipmentConfigOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [expandedCategories, setExpandedCategories] = useState<{ [key: string]: boolean }>({})
  const [selectedEquipment, setSelectedEquipment] = useState<ProjectEquipment[]>([])
  const [newProject, setNewProject] = useState<Omit<Project, "id" | "projectNumber">>({
    name: "",
    client: "",
    startDate: "",
    endDate: "",
    status: "Pendiente",
    value: 0,
    equipment: [],
  })

  const [showAvailabilityDialog, setShowAvailabilityDialog] = useState(false)
  const [pendingEquipment, setPendingEquipment] = useState<{ equipmentId: string; requestedQuantity: number } | null>(
    null,
  )
  const [subleaseProvider, setSubleaseProvider] = useState("")
  const [generalDiscount, setGeneralDiscount] = useState(0)
  const [subleaseQuantity, setSubleaseQuantity] = useState(1)
  const [currentSubleaseProvider, setCurrentSubleaseProvider] = useState("")
  const [showSubleaseDialog, setShowSubleaseDialog] = useState(false)

  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [dateFilter, setDateFilter] = useState<string>("")
  const [dateSortOrder, setDateSortOrder] = useState<"asc" | "desc" | "none">("none") // Added date sorting
  const [hideCancelled, setHideCancelled] = useState(false)
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [showConflictDialog, setShowConflictDialog] = useState(false) // Added conflict dialog state
  const [conflictDetails, setConflictDetails] = useState<{
    equipment: string
    conflictingProjects: Project[]
    availableQuantity: number
    requiredQuantity: number
  } | null>(null)

  const [isAddEquipmentOpen, setIsAddEquipmentOpen] = useState(false)
  const [isEditEquipmentOpen, setIsEditEquipmentOpen] = useState(false)
  const [editingEquipment, setEditingEquipment] = useState<InventoryItem | null>(null)
  const [newEquipment, setNewEquipment] = useState<Partial<InventoryItem>>({
    name: "",
    category: "Equipos",
    subcategory: "",
    quantity: 1,
    pricePerDay: 0,
    type: "bulto",
  })

  const [dateRangeStart, setDateRangeStart] = useState<string>("")
  const [dateRangeEnd, setDateRangeEnd] = useState<string>("")

  const handleAddEquipment = () => {
    if (!newEquipment.name || !newEquipment.pricePerDay) return

    const equipment: InventoryItem = {
      id: Date.now().toString(),
      name: newEquipment.name,
      category: newEquipment.category || "Equipos",
      subcategory: newEquipment.subcategory,
      quantity: newEquipment.quantity || 1,
      pricePerDay: newEquipment.pricePerDay,
      type: newEquipment.type || "bulto",
      status: "Disponible",
    }

    mockInventory.push(equipment)
    setNewEquipment({
      name: "",
      category: "Equipos",
      subcategory: "",
      quantity: 1,
      pricePerDay: 0,
      type: "bulto",
    })
    setIsAddEquipmentOpen(false)
  }

  const handleEditEquipment = () => {
    if (!editingEquipment) return

    const index = mockInventory.findIndex((item) => item.id === editingEquipment.id)
    if (index >= 0) {
      mockInventory[index] = editingEquipment
    }

    setEditingEquipment(null)
    setIsEditEquipmentOpen(false)
  }

  const handleImportCSV = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      const text = e.target?.result as string
      const lines = text.split("\n")
      const headers = lines[0].split(",")

      for (let i = 1; i < lines.length; i++) {
        const values = lines[i].split(",")
        if (values.length >= 6) {
          const equipment: InventoryItem = {
            id: Date.now().toString() + i,
            name: values[0].replace(/"/g, ""),
            category: values[1].replace(/"/g, ""),
            subcategory: values[2].replace(/"/g, ""),
            quantity: Number.parseInt(values[3]) || 1,
            pricePerDay: Number.parseFloat(values[4]) || 0,
            type: values[5].includes("Serializado") ? "serie" : "bulto",
            status: "Disponible",
          }
          mockInventory.push(equipment)
        }
      }
    }
    reader.readAsText(file)
    event.target.value = "" // Reset file input
  }

  const handleCreateProject = () => {
    if (newProject.name && newProject.client && newProject.startDate && newProject.endDate) {
      const projectNumber = `PRJ-${String(projects.length + 1).padStart(3, "0")}`
      const project: Project = {
        id: Date.now().toString(),
        projectNumber, // Auto-generate project number
        ...newProject,
        equipment: selectedEquipment,
        generalDiscount,
      }
      setProjects([...projects, project])
      setIsNewProjectOpen(false)
      setNewProject({
        name: "",
        client: "",
        startDate: "",
        endDate: "",
        status: "Pendiente",
        value: 0,
        equipment: [],
      })
      setSelectedEquipment([])
      setGeneralDiscount(0)
    }
  }

  const handleEditProject = (project: Project) => {
    setSelectedProject(project)
    setIsEditProjectOpen(true)
  }

  const handleViewProject = (project: Project) => {
    setSelectedProject(project)
    setIsViewProjectOpen(true)
  }

  const handleUpdateProject = () => {
    if (selectedProject) {
      setProjects(projects.map((p) => (p.id === selectedProject.id ? selectedProject : p)))
      setIsEditProjectOpen(false)
      setSelectedProject(null)
    }
  }

  const handleDeleteProject = (projectId: string) => {
    setProjects(projects.filter((p) => p.id !== projectId))
  }

  const handleConfigureEquipment = (project: Project) => {
    setSelectedProject(project)
    setSelectedEquipment([...project.equipment])
    setIsEquipmentConfigOpen(true)
  }

  const toggleCategory = (categoryKey: string) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [categoryKey]: !prev[categoryKey],
    }))
  }

  const addEquipmentToProject = (equipmentId: string) => {
    const item = mockInventory.find((inv) => inv.id === equipmentId)
    if (!item) return

    const existingIndex = selectedEquipment.findIndex((eq) => eq.equipmentId === equipmentId)
    const currentQuantity = existingIndex >= 0 ? selectedEquipment[existingIndex].quantity : 0
    const newQuantity = currentQuantity + 1

    // Calculate project days for default factor
    const days = selectedProject
      ? Math.ceil(
          (new Date(selectedProject.endDate).getTime() - new Date(selectedProject.startDate).getTime()) /
            (1000 * 60 * 60 * 24),
        )
      : 1

    const availableQuantity = selectedProject
      ? getAvailableEquipmentFromState(
          equipmentId,
          selectedProject.startDate,
          selectedProject.endDate,
          selectedProject.id,
        )
      : item.quantity

    if (newQuantity > availableQuantity) {
      setPendingEquipment({ equipmentId, requestedQuantity: newQuantity })
      setShowAvailabilityDialog(true)
      return
    }

    // Normal flow - add equipment without exceeding availability
    if (existingIndex >= 0) {
      const updated = [...selectedEquipment]
      updated[existingIndex].quantity = newQuantity
      setSelectedEquipment(updated)
    } else {
      setSelectedEquipment([
        ...selectedEquipment,
        {
          equipmentId,
          quantity: 1,
          factor: days, // Use project days as default factor
          discount: 0,
          status: "Reservado",
        },
      ])
    }
  }

  const handleAvailabilityConfirmation = (addAnyway: boolean) => {
    if (!pendingEquipment) return

    if (addAnyway) {
      setShowAvailabilityDialog(false)
      setShowSubleaseDialog(true)
    } else {
      setPendingEquipment(null)
      setShowAvailabilityDialog(false)
    }
  }

  const handleSubleaseConfirmation = () => {
    if (!pendingEquipment || !currentSubleaseProvider) return

    const item = mockInventory.find((inv) => inv.id === pendingEquipment.equipmentId)
    if (!item) return

    const days = selectedProject
      ? Math.ceil(
          (new Date(selectedProject.endDate).getTime() - new Date(selectedProject.startDate).getTime()) /
            (1000 * 60 * 60 * 24),
        )
      : 1

    const existingIndex = selectedEquipment.findIndex((eq) => eq.equipmentId === pendingEquipment.equipmentId)
    const availableFromInventory = item.quantity
    const totalNeeded = pendingEquipment.requestedQuantity
    const fromSublease = Math.min(subleaseQuantity, totalNeeded - availableFromInventory)

    if (existingIndex >= 0) {
      const updated = [...selectedEquipment]
      updated[existingIndex] = {
        ...updated[existingIndex],
        quantity: totalNeeded,
        exceedsAvailability: true,
        subleaseProvider: currentSubleaseProvider,
      }
      setSelectedEquipment(updated)
    } else {
      setSelectedEquipment([
        ...selectedEquipment,
        {
          equipmentId: pendingEquipment.equipmentId,
          quantity: totalNeeded,
          factor: days,
          discount: 0,
          status: "Reservado",
          exceedsAvailability: true,
          subleaseProvider: currentSubleaseProvider,
        },
      ])
    }

    // Check if we still need more equipment
    const stillNeeded = totalNeeded - availableFromInventory - fromSublease
    if (stillNeeded > 0) {
      setPendingEquipment({ ...pendingEquipment, requestedQuantity: stillNeeded })
      setCurrentSubleaseProvider("")
      setSubleaseQuantity(1)
      // Keep sublease dialog open for next provider
    } else {
      setShowSubleaseDialog(false)
      setPendingEquipment(null)
      setCurrentSubleaseProvider("")
      setSubleaseQuantity(1)
    }
  }

  const updateProjectEquipment = (index: number, field: keyof ProjectEquipment, value: any) => {
    const updated = [...selectedEquipment]
    const equipment = updated[index]
    const item = mockInventory.find((inv) => inv.id === equipment.equipmentId)

    if (field === "quantity" && item && value > item.quantity) {
      // Show availability dialog for quantity changes that exceed availability
      setPendingEquipment({ equipmentId: equipment.equipmentId, requestedQuantity: value })
      setShowAvailabilityDialog(true)
      return
    }

    updated[index] = { ...updated[index], [field]: value }

    // Reset exceedsAvailability flag if quantity is back within limits
    if (field === "quantity" && item && value <= item.quantity) {
      updated[index].exceedsAvailability = false
      updated[index].subleaseProvider = undefined
    }

    setSelectedEquipment(updated)
  }

  const removeEquipmentFromProject = (index: number) => {
    setSelectedEquipment(selectedEquipment.filter((_, i) => i !== index))
  }

  const saveEquipmentConfiguration = () => {
    if (selectedProject) {
      const days = Math.ceil(
        (new Date(selectedProject.endDate).getTime() - new Date(selectedProject.startDate).getTime()) /
          (1000 * 60 * 60 * 24),
      )
      const calculatedValue = calculateProjectValue(selectedEquipment, mockInventory, days, generalDiscount)

      const updatedProject = {
        ...selectedProject,
        equipment: selectedEquipment,
        value: calculatedValue,
        generalDiscount: generalDiscount,
      }

      setProjects(projects.map((p) => (p.id === selectedProject.id ? updatedProject : p)))
      setIsEquipmentConfigOpen(false)
      setSelectedProject(null)
      setSelectedEquipment([])
      setGeneralDiscount(0)
    }
  }

  const updateEquipmentInView = (index: number, field: keyof ProjectEquipment, value: any) => {
    if (selectedProject) {
      const updatedEquipment = [...selectedProject.equipment]
      updatedEquipment[index] = { ...updatedEquipment[index], [field]: value }

      const days = Math.ceil(
        (new Date(selectedProject.endDate).getTime() - new Date(selectedProject.startDate).getTime()) /
          (1000 * 60 * 60 * 24),
      )
      const calculatedValue = calculateProjectValue(updatedEquipment, mockInventory, days)

      const updatedProject = {
        ...selectedProject,
        equipment: updatedEquipment,
        value: calculatedValue,
      }

      setProjects(projects.map((p) => (p.id === selectedProject.id ? updatedProject : p)))
      setSelectedProject(updatedProject)
    }
  }

  const handleDateChange = (projectId: string, field: "startDate" | "endDate", value: string) => {
    const updatedProjects = projects.map((project) => {
      if (project.id === projectId) {
        const updatedProject = { ...project, [field]: value }

        // Recalculate days and update equipment factors
        const days = Math.ceil(
          (new Date(updatedProject.endDate).getTime() - new Date(updatedProject.startDate).getTime()) /
            (1000 * 60 * 60 * 24),
        )

        // Update equipment factors to match new project duration
        const updatedEquipment = project.equipment.map((eq) => ({
          ...eq,
          factor: days,
        }))

        // Recalculate project value
        const calculatedValue = calculateProjectValue(
          updatedEquipment,
          mockInventory,
          days,
          project.generalDiscount || 0,
        )

        return {
          ...updatedProject,
          equipment: updatedEquipment,
          value: calculatedValue,
        }
      }
      return project
    })

    setProjects(updatedProjects)

    // Update selected project if it's the one being modified
    if (selectedProject?.id === projectId) {
      const updatedProject = updatedProjects.find((p) => p.id === projectId)
      if (updatedProject) {
        setSelectedProject(updatedProject)
      }
    }
  }

  const getProjectsUsingEquipment = (equipmentId: string) => {
    return projects.filter((project) => project.equipment.some((eq) => eq.equipmentId === equipmentId))
  }

  const checkEquipmentConflicts = (projectId: string, startDate: string, endDate: string) => {
    const project = projects.find((p) => p.id === projectId)
    if (!project) return

    const conflicts: {
      equipment: string
      conflictingProjects: Project[]
      availableQuantity: number
      requiredQuantity: number
    }[] = []

    project.equipment.forEach((eq) => {
      const available = getAvailableEquipmentFromState(eq.equipmentId, startDate, endDate, projectId)
      if (available < eq.quantity) {
        const conflictingProjects = projects.filter((p) => {
          if (p.id === projectId || p.status === "Cancelado") return false

          const projectStart = new Date(p.startDate)
          const projectEnd = new Date(p.endDate)
          const newStart = new Date(startDate)
          const newEnd = new Date(endDate)

          const hasOverlap = projectStart <= newEnd && projectEnd >= newStart

          return (
            hasOverlap &&
            (p.status === "Aprobado" || p.status === "En Proceso" || p.status === "Confirmado") &&
            p.equipment.some((e) => e.equipmentId === eq.equipmentId)
          )
        })

        const equipmentName = mockInventory.find((inv) => inv.id === eq.equipmentId)?.name || "Equipo desconocido"

        conflicts.push({
          equipment: equipmentName,
          conflictingProjects,
          availableQuantity: available,
          requiredQuantity: eq.quantity,
        })
      }
    })

    if (conflicts.length > 0) {
      setConflictDetails(conflicts[0]) // Show first conflict
      setShowConflictDialog(true)
    }
  }

  const [dateFilterFrom, setDateFilterFrom] = useState<string>("")
  const [dateFilterTo, setDateFilterTo] = useState<string>("")
  const [sortByDate, setSortByDate] = useState<"asc" | "desc" | null>(null)

  const filteredProjects = projects
    .filter((project) => {
      if (statusFilter !== "all" && statusFilter && project.status !== statusFilter) return false
      if (hideCancelled && project.status === "Cancelado") return false

      if (dateFilterFrom || dateFilterTo) {
        const projectStart = new Date(project.startDate)
        const projectEnd = new Date(project.endDate)
        const filterStart = dateFilterFrom ? new Date(dateFilterFrom) : null
        const filterEnd = dateFilterTo ? new Date(dateFilterTo) : null

        if (filterStart && projectEnd < filterStart) return false
        if (filterEnd && projectStart > filterEnd) return false
      }

      if (showEquipmentSearch && equipmentSearchTerm) {
        const searchLower = equipmentSearchTerm.toLowerCase()
        const hasEquipment = project.equipment?.some((eq) => {
          const inventoryItem = inventory.find((inv) => inv.id === eq.equipmentId)
          return (
            inventoryItem?.name?.toLowerCase().includes(searchLower) ||
            inventoryItem?.category?.toLowerCase().includes(searchLower) ||
            inventoryItem?.subcategory?.toLowerCase().includes(searchLower)
          )
        })
        if (!hasEquipment) return false
      }

      if (searchTerm && !showEquipmentSearch) {
        const searchLower = searchTerm.toLowerCase()
        return (
          project.name?.toLowerCase().includes(searchLower) ||
          project.client?.toLowerCase().includes(searchLower) ||
          project.projectNumber?.toLowerCase().includes(searchLower)
        )
      }

      return true
    })
    .sort((a, b) => {
      if (sortByDate === null) return 0
      const dateA = new Date(a.startDate).getTime()
      const dateB = new Date(b.startDate).getTime()
      return sortByDate === "asc" ? dateA - dateB : dateB - dateA
    })

  const filteredInventory = inventory.filter((item) => {
    const searchTerm = inventorySearchTerm
    if (!searchTerm) return true
    return (
      item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.subcategory?.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })

  const printBudget = () => {
    if (!selectedProject) return

    const printWindow = window.open("", "_blank")
    if (!printWindow) return

    const projectValue = calculateProjectValue(
      selectedProject.equipment,
      inventory,
      Math.ceil(
        (new Date(selectedProject.endDate).getTime() - new Date(selectedProject.startDate).getTime()) /
          (1000 * 60 * 60 * 24),
      ),
      selectedProject.generalDiscount,
    )

    const equipmentRows = selectedProject.equipment
      .map((eq) => {
        const inventoryItem = inventory.find((inv) => inv.id === eq.equipmentId)
        if (!inventoryItem) return ""

        const subtotal = inventoryItem.pricePerDay * eq.quantity * eq.factor
        const discountAmount = (subtotal * eq.discount) / 100
        const finalPrice = subtotal - discountAmount

        return `
        <tr>
          <td style="padding: 8px; border: 1px solid #ddd;">${inventoryItem.name}</td>
          <td style="padding: 8px; border: 1px solid #ddd; text-align: center;">${eq.quantity}</td>
          <td style="padding: 8px; border: 1px solid #ddd; text-align: center;">${eq.factor}</td>
          <td style="padding: 8px; border: 1px solid #ddd; text-align: right;">$${inventoryItem.pricePerDay.toFixed(2)}</td>
          <td style="padding: 8px; border: 1px solid #ddd; text-align: right;">${eq.discount}%</td>
          <td style="padding: 8px; border: 1px solid #ddd; text-align: right;">$${finalPrice.toFixed(2)}</td>
        </tr>
      `
      })
      .join("")

    printWindow.document.write(`
      <html>
        <head>
          <title>Presupuesto - ${selectedProject.name}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            .header { text-align: center; margin-bottom: 30px; }
            .project-info { margin-bottom: 20px; }
            table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
            th { background-color: #f5f5f5; padding: 10px; border: 1px solid #ddd; }
            .total { font-weight: bold; font-size: 18px; text-align: right; margin-top: 20px; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>PRESUPUESTO</h1>
            <h2>${selectedProject.name}</h2>
          </div>
          <div class="project-info">
            <p><strong>Cliente:</strong> ${selectedProject.client}</p>
            <p><strong>Proyecto N°:</strong> ${selectedProject.projectNumber}</p>
            <p><strong>Fecha Inicio:</strong> ${selectedProject.startDate}</p>
            <p><strong>Fecha Fin:</strong> ${selectedProject.endDate}</p>
            <p><strong>Estado:</strong> ${selectedProject.status}</p>
          </div>
          <table>
            <thead>
              <tr>
                <th>Equipo</th>
                <th>Cantidad</th>
                <th>Jornadas</th>
                <th>Precio/Día</th>
                <th>Descuento</th>
                <th>Subtotal</th>
              </tr>
            </thead>
            <tbody>
              ${equipmentRows}
            </tbody>
          </table>
          <div class="total">
            <p>Descuento General: ${selectedProject.generalDiscount}%</p>
            <p>TOTAL: $${projectValue.toFixed(2)}</p>
          </div>
        </body>
      </html>
    `)
    printWindow.document.close()
    printWindow.print()
  }

  const printDeliveryNote = () => {
    if (!selectedProject) return

    const printWindow = window.open("", "_blank")
    if (!printWindow) return

    const equipmentRows = selectedProject.equipment
      .map((eq) => {
        const inventoryItem = inventory.find((inv) => inv.id === eq.equipmentId)
        if (!inventoryItem) return ""

        return `
        <tr>
          <td style="padding: 8px; border: 1px solid #ddd;">${inventoryItem.name}</td>
          <td style="padding: 8px; border: 1px solid #ddd;">${inventoryItem.category}</td>
          <td style="padding: 8px; border: 1px solid #ddd; text-align: center;">${eq.quantity}</td>
          <td style="padding: 8px; border: 1px solid #ddd; text-align: center;">${eq.factor}</td>
          <td style="padding: 8px; border: 1px solid #ddd;">${inventoryItem.description || "N/A"}</td>
        </tr>
      `
      })
      .join("")

    printWindow.document.write(`
      <html>
        <head>
          <title>Remito - ${selectedProject.name}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            .header { text-align: center; margin-bottom: 30px; }
            .project-info { margin-bottom: 20px; }
            table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
            th { background-color: #f5f5f5; padding: 10px; border: 1px solid #ddd; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>REMITO</h1>
            <h2>${selectedProject.name}</h2>
          </div>
          <div class="project-info">
            <p><strong>Cliente:</strong> ${selectedProject.client}</p>
            <p><strong>Proyecto N°:</strong> ${selectedProject.projectNumber}</p>
            <p><strong>Fecha Inicio:</strong> ${selectedProject.startDate}</p>
            <p><strong>Fecha Fin:</strong> ${selectedProject.endDate}</p>
            <p><strong>Estado:</strong> ${selectedProject.status}</p>
          </div>
          <table>
            <thead>
              <tr>
                <th>Equipo</th>
                <th>Categoría</th>
                <th>Cantidad</th>
                <th>Jornadas</th>
                <th>Descripción</th>
              </tr>
            </thead>
            <tbody>
              ${equipmentRows}
            </tbody>
          </table>
        </body>
      </html>
    `)
    printWindow.document.close()
    printWindow.print()
  }

  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleCSVImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      const csvText = event.target?.result as string
      const lines = csvText.split("\n")
      const headers = lines[0].split(",")

      for (let i = 1; i < lines.length; i++) {
        const data = lines[i].split(",")
        if (data.length === headers.length) {
          const newItem: InventoryItem = {
            id: Date.now().toString() + i,
            name: data[0].replace(/"/g, ""),
            category: data[1].replace(/"/g, ""),
            subcategory: data[2].replace(/"/g, ""),
            quantity: Number.parseInt(data[3]) || 1,
            pricePerDay: Number.parseFloat(data[4]) || 0,
            type: data[5].includes("Serializado") ? "serie" : "bulto",
            status: "Disponible",
          }
          mockInventory.push(newItem)
        }
      }
      setInventory([...mockInventory])
    }
    reader.readAsText(file)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="px-6 py-4">
          <h1 className="text-2xl font-semibold text-gray-900">Sistema de Alquileres</h1>
        </div>
      </header>

      <main className="p-6">
        <Tabs defaultValue="projects" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="projects">Proyectos</TabsTrigger>
            <TabsTrigger value="inventory">Inventario</TabsTrigger>
          </TabsList>

          <TabsContent value="projects">
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-lg border shadow-sm">
                <div className="flex flex-col space-y-4">
                  {/* Top row - Main search and create button */}
                  <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input
                          type="search"
                          placeholder="Buscar proyecto..."
                          value={searchTerm}
                          onChange={(e) => {
                            setSearchTerm(e.target.value)
                            setShowEquipmentSearch(false)
                          }}
                          className="pl-10 w-64"
                          disabled={showEquipmentSearch}
                        />
                      </div>
                      <Button onClick={() => setShowCreateDialog(true)} className="bg-gray-800 hover:bg-gray-700">
                        <Plus className="w-4 h-4 mr-2" />
                        Crear Proyecto
                      </Button>
                    </div>

                    <Button
                      variant="outline"
                      onClick={() => setShowEquipmentSearch(!showEquipmentSearch)}
                      className="flex items-center"
                    >
                      <Package className="w-4 h-4 mr-2" />
                      {showEquipmentSearch ? "Buscar Proyectos" : "Buscar por Equipo"}
                    </Button>
                  </div>

                  {/* Equipment search row - only shown when active */}
                  {showEquipmentSearch && (
                    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input
                          type="search"
                          placeholder="Buscar equipo..."
                          value={equipmentSearchTerm}
                          onChange={(e) => setEquipmentSearchTerm(e.target.value)}
                          className="pl-10 w-64"
                        />
                      </div>
                      <div className="text-sm text-gray-600 bg-blue-50 px-3 py-2 rounded-md">
                        Mostrando proyectos que contienen el equipo buscado
                      </div>
                    </div>
                  )}

                  {/* Filters row */}
                  <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between pt-4 border-t border-gray-200">
                    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                      <div className="flex items-center gap-2">
                        <Label htmlFor="status-filter" className="text-sm font-medium text-gray-700 whitespace-nowrap">
                          Estado:
                        </Label>
                        <select
                          id="status-filter"
                          className="block pl-3 pr-8 py-2 text-sm border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-gray-500 rounded-md"
                          value={statusFilter}
                          onChange={(e) => setStatusFilter(e.target.value)}
                        >
                          <option value="">Todos</option>
                          <option value="Pendiente">Pendiente</option>
                          <option value="Confirmado">Confirmado</option>
                          <option value="En proceso">En proceso</option>
                          <option value="Aprobado">Aprobado</option>
                          <option value="Completado">Completado</option>
                          <option value="Cancelado">Cancelado</option>
                        </select>
                      </div>

                      <div className="flex items-center gap-2">
                        <Label htmlFor="date-from" className="text-sm font-medium text-gray-700 whitespace-nowrap">
                          Desde:
                        </Label>
                        <Input
                          type="date"
                          id="date-from"
                          value={dateFilterFrom}
                          onChange={(e) => setDateFilterFrom(e.target.value)}
                          className="w-auto text-sm"
                        />
                      </div>

                      <div className="flex items-center gap-2">
                        <Label htmlFor="date-to" className="text-sm font-medium text-gray-700 whitespace-nowrap">
                          Hasta:
                        </Label>
                        <Input
                          type="date"
                          id="date-to"
                          value={dateFilterTo}
                          onChange={(e) => setDateFilterTo(e.target.value)}
                          className="w-auto text-sm"
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <Label className="flex items-center gap-2 text-sm">
                        <input
                          type="checkbox"
                          checked={hideCancelled}
                          onChange={(e) => setHideCancelled(e.target.checked)}
                          className="rounded border-gray-300 text-gray-600 focus:ring-gray-500"
                        />
                        <span className="text-gray-700">Ocultar Cancelados</span>
                      </Label>

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSortByDate(sortByDate === "asc" ? "desc" : "asc")}
                        className="flex items-center gap-2"
                      >
                        <Calendar className="w-4 h-4" />
                        Fecha {sortByDate === "asc" ? "↑" : "↓"}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          N° Proyecto
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Proyecto
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Cliente
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Fecha Inicio
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Fecha Fin
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Estado
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Valor
                        </th>
                        <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Acciones
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {filteredProjects.map((project) => (
                        <tr key={project.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {project.projectNumber}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{project.name}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{project.client}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{project.startDate}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{project.endDate}</td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                project.status === "Completado"
                                  ? "bg-green-100 text-green-800"
                                  : project.status === "En proceso"
                                    ? "bg-blue-100 text-blue-800"
                                    : project.status === "Aprobado"
                                      ? "bg-purple-100 text-purple-800"
                                      : project.status === "Confirmado"
                                        ? "bg-yellow-100 text-yellow-800"
                                        : project.status === "Cancelado"
                                          ? "bg-red-100 text-red-800"
                                          : "bg-gray-100 text-gray-800"
                              }`}
                            >
                              {project.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right font-medium">
                            {formatCurrency(project.value)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-center">
                            <div className="flex items-center justify-center gap-1">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleViewProject(project)}
                                className="h-8 w-8 p-0"
                                title="Ver proyecto"
                              >
                                <Eye className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleEditProject(project)}
                                className="h-8 w-8 p-0"
                                title="Editar proyecto"
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleConfigureEquipment(project)}
                                className="h-8 w-8 p-0"
                                title="Configurar equipos"
                              >
                                <Wrench className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDeleteProject(project.id)}
                                className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                                title="Eliminar proyecto"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="inventory">
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-lg border shadow-sm">
                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                  <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        type="search"
                        placeholder="Buscar equipo..."
                        value={inventorySearchTerm}
                        onChange={(e) => setInventorySearchTerm(e.target.value)}
                        className="pl-10 w-64"
                      />
                    </div>
                    <Button onClick={() => setIsAddEquipmentOpen(true)} className="bg-gray-800 hover:bg-gray-700">
                      <Plus className="w-4 h-4 mr-2" />
                      Agregar Equipo
                    </Button>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                    <Button onClick={downloadInventoryCSV} variant="outline">
                      <Download className="w-4 h-4 mr-2" />
                      Descargar CSV
                    </Button>
                    <input type="file" accept=".csv" onChange={handleCSVImport} className="hidden" ref={fileInputRef} />
                    <Button onClick={() => fileInputRef.current?.click()} variant="outline">
                      <Upload className="w-4 h-4 mr-2" />
                      Importar CSV
                    </Button>
                  </div>
                </div>
                \
              </div>

              <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-6">
                  {filteredInventory.map((item) => (
                    <div key={item.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-medium text-gray-900 text-sm">{item.name}</h3>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setEditingEquipment(item)
                            setIsEditEquipmentOpen(true)
                          }}
                          className="h-6 w-6 p-0"
                        >
                          <Edit className="w-3 h-3" />
                        </Button>
                      </div>
                      <p className="text-xs text-gray-600 mb-1">{item.category}</p>
                      {item.subcategory && <p className="text-xs text-gray-500 mb-2">{item.subcategory}</p>}
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-gray-600">Cantidad: {item.quantity}</span>
                        <span className="font-medium text-gray-900">{formatCurrency(item.pricePerDay)}/día</span>
                      </div>
                      <div className="mt-2">
                        <span className="text-xs text-gray-500">
                          {item.type === "serie" ? "Serializado" : "Por Bulto"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* Create Project Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Crear Nuevo Proyecto</DialogTitle>
            <DialogDescription>Crea un nuevo proyecto para gestionar tus alquileres.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Nombre del Proyecto
              </Label>
              <Input
                type="text"
                id="name"
                value={newProject.name}
                onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="client" className="text-right">
                Cliente
              </Label>
              <Input
                type="text"
                id="client"
                value={newProject.client}
                onChange={(e) => setNewProject({ ...newProject, client: e.target.value })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="start-date" className="text-right">
                Fecha de Inicio
              </Label>
              <Input
                type="date"
                id="start-date"
                value={newProject.startDate}
                onChange={(e) => setNewProject({ ...newProject, startDate: e.target.value })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="end-date" className="text-right">
                Fecha de Fin
              </Label>
              <Input
                type="date"
                id="end-date"
                value={newProject.endDate}
                onChange={(e) => setNewProject({ ...newProject, endDate: e.target.value })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="status" className="text-right">
                Estado
              </Label>
              <select
                id="status"
                className="col-span-3 mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                value={newProject.status}
                onChange={(e) => setNewProject({ ...newProject, status: e.target.value as Project["status"] })}
              >
                <option value="Pendiente">Pendiente</option>
                <option value="Confirmado">Confirmado</option>
                <option value="En Proceso">En Proceso</option>
                <option value="Aprobado">Aprobado</option>
                <option value="Completado">Completado</option>
                <option value="Cancelado">Cancelado</option>
              </select>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="secondary" onClick={() => setShowCreateDialog(false)}>
              Cancelar
            </Button>
            <Button type="submit" onClick={handleCreateProject}>
              Crear Proyecto
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Equipment Configuration Dialog */}
      <Dialog open={isEquipmentConfigOpen} onOpenChange={setIsEquipmentConfigOpen}>
        <DialogContent className="sm:max-w-[1200px] max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>Configurar Equipos - {selectedProject?.name}</DialogTitle>
            <DialogDescription>
              <div className="flex items-center gap-4 mt-2">
                <span>
                  Proyecto: {selectedProject?.startDate} - {selectedProject?.endDate}
                </span>
                <span className="text-sm text-gray-500">
                  (
                  {selectedProject
                    ? Math.ceil(
                        (new Date(selectedProject.endDate).getTime() - new Date(selectedProject.startDate).getTime()) /
                          (1000 * 60 * 60 * 24),
                      )
                    : 0}{" "}
                  días)
                </span>
              </div>
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-3 gap-6 py-4">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Inventario</h3>
              <div className="max-h-96 overflow-y-auto space-y-2">
                {Object.entries(getEquipmentCategories(inventory)).map(([categoryKey, subcategories]) => (
                  <div key={categoryKey} className="border rounded-md p-2">
                    <div
                      className="flex items-center justify-between cursor-pointer"
                      onClick={() => toggleCategory(categoryKey)}
                    >
                      <h4 className="text-sm font-semibold">{categoryKey}</h4>
                      <Button variant="ghost" size="sm">
                        {expandedCategories[categoryKey] ? "−" : "+"}
                      </Button>
                    </div>
                    {expandedCategories[categoryKey] && (
                      <div className="space-y-2 mt-2">
                        {Object.entries(subcategories).map(([subcategoryKey, items]) => (
                          <div key={subcategoryKey} className="border rounded-md p-2">
                            <h5 className="text-xs font-semibold text-gray-600">{subcategoryKey}</h5>
                            <div className="space-y-1 mt-1">
                              {items.map((item) => (
                                <div key={item.id} className="flex items-center justify-between text-xs">
                                  <span className="flex-1">{item.name}</span>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => addEquipmentToProject(item.id)}
                                    className="h-6 px-2 text-xs"
                                  >
                                    +
                                  </Button>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="col-span-2 space-y-4">
              <h3 className="text-lg font-semibold">Equipos Seleccionados</h3>
              <div className="max-h-96 overflow-y-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 sticky top-0">
                    <tr>
                      <th className="text-left p-2 font-medium text-gray-900">Equipo</th>
                      <th className="text-center p-2 font-medium text-gray-900">Cantidad</th>
                      <th className="text-center p-2 font-medium text-gray-900">Jornada/s</th>
                      <th className="text-center p-2 font-medium text-gray-900">Precio/día</th>
                      <th className="text-center p-2 font-medium text-gray-900">Descuento</th>
                      <th className="text-center p-2 font-medium text-gray-900">Subtotal</th>
                      <th className="text-center p-2 font-medium text-gray-900">Acción</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedEquipment.map((equipment, index) => {
                      const inventoryItem = inventory.find((inv) => inv.id === equipment.equipmentId)
                      if (!inventoryItem) return null

                      const subtotal = inventoryItem.pricePerDay * equipment.quantity * equipment.factor
                      const discountAmount = (subtotal * equipment.discount) / 100
                      const finalPrice = subtotal - discountAmount

                      return (
                        <tr
                          key={index}
                          className={equipment.exceedsAvailability && !equipment.subleaseProvider ? "bg-red-50" : ""}
                        >
                          <td className="p-2">
                            <div>
                              <div className="font-medium">{inventoryItem.name}</div>
                              <div className="text-xs text-gray-500">{inventoryItem.category}</div>
                              {equipment.subleaseProvider && (
                                <div className="text-xs text-blue-600">Subalquiler: {equipment.subleaseProvider}</div>
                              )}
                            </div>
                          </td>
                          <td className="p-2 text-center">
                            <Input
                              type="number"
                              min="1"
                              value={equipment.quantity}
                              onChange={(e) =>
                                updateProjectEquipment(index, "quantity", Number.parseInt(e.target.value) || 1)
                              }
                              className="w-16 text-center"
                            />
                          </td>
                          <td className="p-2 text-center">
                            <Input
                              type="number"
                              min="1"
                              value={equipment.factor}
                              onChange={(e) =>
                                updateProjectEquipment(index, "factor", Number.parseInt(e.target.value) || 1)
                              }
                              className="w-16 text-center"
                            />
                          </td>
                          <td className="p-2 text-center">{formatCurrency(inventoryItem.pricePerDay)}</td>
                          <td className="p-2 text-center">
                            <Input
                              type="number"
                              min="0"
                              max="100"
                              value={equipment.discount}
                              onChange={(e) =>
                                updateProjectEquipment(index, "discount", Number.parseFloat(e.target.value) || 0)
                              }
                              className="w-16 text-center"
                            />
                          </td>
                          <td className="p-2 text-center font-medium">{formatCurrency(finalPrice)}</td>
                          <td className="p-2 text-center">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeEquipmentFromProject(index)}
                              className="h-6 w-6 p-0 text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t">
                <div className="flex items-center gap-2">
                  <Label htmlFor="general-discount">Descuento General:</Label>
                  <Input
                    type="number"
                    id="general-discount"
                    min="0"
                    max="100"
                    value={generalDiscount}
                    onChange={(e) => setGeneralDiscount(Number.parseFloat(e.target.value) || 0)}
                    className="w-20"
                  />
                  <span className="text-sm text-gray-500">%</span>
                </div>
                <div className="ml-auto text-lg font-semibold">
                  Total:{" "}
                  {formatCurrency(
                    selectedProject
                      ? calculateProjectValue(
                          selectedEquipment,
                          inventory,
                          Math.ceil(
                            (new Date(selectedProject.endDate).getTime() -
                              new Date(selectedProject.startDate).getTime()) /
                              (1000 * 60 * 60 * 24),
                          ),
                          generalDiscount,
                        )
                      : 0,
                  )}
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="secondary" onClick={() => setIsEquipmentConfigOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit" onClick={saveEquipmentConfiguration}>
              Guardar Configuración
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Equipment Dialog */}
      <Dialog open={isAddEquipmentOpen} onOpenChange={setIsAddEquipmentOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Agregar Nuevo Equipo</DialogTitle>
            <DialogDescription>Agrega un nuevo equipo al inventario.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="equipment-name" className="text-right">
                Nombre
              </Label>
              <Input
                id="equipment-name"
                value={newEquipment.name || ""}
                onChange={(e) => setNewEquipment({ ...newEquipment, name: e.target.value })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="equipment-category" className="text-right">
                Categoría
              </Label>
              <Input
                id="equipment-category"
                value={newEquipment.category || ""}
                onChange={(e) => setNewEquipment({ ...newEquipment, category: e.target.value })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="equipment-subcategory" className="text-right">
                Subcategoría
              </Label>
              <Input
                id="equipment-subcategory"
                value={newEquipment.subcategory || ""}
                onChange={(e) => setNewEquipment({ ...newEquipment, subcategory: e.target.value })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="equipment-quantity" className="text-right">
                Cantidad
              </Label>
              <Input
                id="equipment-quantity"
                type="number"
                min="1"
                value={newEquipment.quantity || 1}
                onChange={(e) => setNewEquipment({ ...newEquipment, quantity: Number.parseInt(e.target.value) || 1 })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="equipment-price" className="text-right">
                Precio/día
              </Label>
              <Input
                id="equipment-price"
                type="number"
                min="0"
                step="0.01"
                value={newEquipment.pricePerDay || 0}
                onChange={(e) =>
                  setNewEquipment({ ...newEquipment, pricePerDay: Number.parseFloat(e.target.value) || 0 })
                }
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="equipment-type" className="text-right">
                Tipo
              </Label>
              <select
                id="equipment-type"
                value={newEquipment.type || "bulto"}
                onChange={(e) => setNewEquipment({ ...newEquipment, type: e.target.value as "bulto" | "serie" })}
                className="col-span-3 mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
              >
                <option value="bulto">Por Bulto</option>
                <option value="serie">Serializado</option>
              </select>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="secondary" onClick={() => setIsAddEquipmentOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit" onClick={handleAddEquipment}>
              Agregar Equipo
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Availability Dialog */}
      <Dialog open={showAvailabilityDialog} onOpenChange={setShowAvailabilityDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>No Disponibilidad</DialogTitle>
            <DialogDescription>
              La cantidad solicitada excede el inventario disponible. ¿Desea agregarlo de todas maneras?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button type="button" variant="secondary" onClick={() => handleAvailabilityConfirmation(false)}>
              Cancelar
            </Button>
            <Button type="submit" onClick={() => handleAvailabilityConfirmation(true)}>
              Agregar de todas maneras
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Sublease Dialog */}
      <Dialog open={showSubleaseDialog} onOpenChange={setShowSubleaseDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Configurar Subalquiler</DialogTitle>
            <DialogDescription>Ingrese los detalles del subalquiler para este equipo.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="sublease-provider" className="text-right">
                Proveedor
              </Label>
              <Input
                id="sublease-provider"
                value={currentSubleaseProvider}
                onChange={(e) => setCurrentSubleaseProvider(e.target.value)}
                className="col-span-3"
                placeholder="Nombre del proveedor"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="sublease-quantity" className="text-right">
                Cantidad
              </Label>
              <Input
                id="sublease-quantity"
                type="number"
                min="1"
                value={subleaseQuantity}
                onChange={(e) => setSubleaseQuantity(Number.parseInt(e.target.value) || 1)}
                className="col-span-3"
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="secondary" onClick={() => setShowSubleaseDialog(false)}>
              Cancelar
            </Button>
            <Button type="submit" onClick={handleSubleaseConfirmation}>
              Confirmar Subalquiler
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Project Dialog */}
      <Dialog open={isViewProjectOpen} onOpenChange={setIsViewProjectOpen}>
        <DialogContent className="sm:max-w-[800px] max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>Detalles del Proyecto</DialogTitle>
            <DialogDescription>Vista completa del proyecto y sus equipos.</DialogDescription>
          </DialogHeader>
          {selectedProject && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700">Proyecto N°</Label>
                  <p className="text-sm text-gray-900">{selectedProject.projectNumber}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700">Nombre</Label>
                  <p className="text-sm text-gray-900">{selectedProject.name}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700">Cliente</Label>
                  <p className="text-sm text-gray-900">{selectedProject.client}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700">Estado</Label>
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(selectedProject.status)}`}
                  >
                    {selectedProject.status}
                  </span>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700">Fecha Inicio</Label>
                  <p className="text-sm text-gray-900">{selectedProject.startDate}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700">Fecha Fin</Label>
                  <p className="text-sm text-gray-900">{selectedProject.endDate}</p>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 mb-2 block">Equipos Asignados</Label>
                <div className="max-h-64 overflow-y-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50 sticky top-0">
                      <tr>
                        <th className="text-left p-2 font-medium text-gray-900">Equipo</th>
                        <th className="text-center p-2 font-medium text-gray-900">Cantidad</th>
                        <th className="text-center p-2 font-medium text-gray-900">Jornada/s</th>
                        <th className="text-center p-2 font-medium text-gray-900">Precio/día</th>
                        <th className="text-center p-2 font-medium text-gray-900">Descuento</th>
                        <th className="text-center p-2 font-medium text-gray-900">Subtotal</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedProject.equipment.map((equipment, index) => {
                        const inventoryItem = inventory.find((inv) => inv.id === equipment.equipmentId)
                        if (!inventoryItem) return null

                        const subtotal = inventoryItem.pricePerDay * equipment.quantity * equipment.factor
                        const discountAmount = (subtotal * equipment.discount) / 100
                        const finalPrice = subtotal - discountAmount

                        return (
                          <tr key={index}>
                            <td className="p-2">
                              <div>
                                <div className="font-medium">{inventoryItem.name}</div>
                                <div className="text-xs text-gray-500">{inventoryItem.category}</div>
                                {equipment.subleaseProvider && (
                                  <div className="text-xs text-blue-600">Subalquiler: {equipment.subleaseProvider}</div>
                                )}
                              </div>
                            </td>
                            <td className="p-2 text-center">{equipment.quantity}</td>
                            <td className="p-2 text-center">{equipment.factor}</td>
                            <td className="p-2 text-center">{formatCurrency(inventoryItem.pricePerDay)}</td>
                            <td className="p-2 text-center">{equipment.discount}%</td>
                            <td className="p-2 text-center font-medium">{formatCurrency(finalPrice)}</td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t">
                <div className="text-sm text-gray-600">Descuento General: {selectedProject.generalDiscount || 0}%</div>
                <div className="text-lg font-semibold">
                  Total:{" "}
                  {formatCurrency(
                    calculateProjectValue(
                      selectedProject.equipment,
                      inventory,
                      Math.ceil(
                        (new Date(selectedProject.endDate).getTime() - new Date(selectedProject.startDate).getTime()) /
                          (1000 * 60 * 60 * 24),
                      ),
                      selectedProject.generalDiscount,
                    ),
                  )}
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <div className="flex gap-2">
              <Button type="button" variant="secondary" onClick={printBudget}>
                Presupuesto
              </Button>
              <Button type="button" variant="secondary" onClick={printDeliveryNote}>
                Remito
              </Button>
            </div>
            <Button type="button" onClick={() => setIsViewProjectOpen(false)}>
              Cerrar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
