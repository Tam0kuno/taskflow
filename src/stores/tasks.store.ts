import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import type { Task, TaskPriority, TaskStatus } from '../types/task'
import { loadFromStorage, saveToStorage } from '../utils/storage'

const STORAGE_KEY = 'taskflow-tasks'

const initialTasks: Task[] = [
    {
        id: crypto.randomUUID(),
        title: 'Create TaskFlow project',
        description: 'Set up Vue 3, TypeScript, Pinia and Vue Router.',
        status: 'done',
        priority: 'high',
        deadline: null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: crypto.randomUUID(),
        title: 'Design task board',
        description: 'Build a clean kanban board with columns and task cards.',
        status: 'in-progress',
        priority: 'medium',
        deadline: null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: crypto.randomUUID(),
        title: 'Add filters',
        description: 'Implement search, status and priority filters.',
        status: 'todo',
        priority: 'low',
        deadline: null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    }
]

export const useTasksStore = defineStore('tasks', () => {
    const tasks = ref<Task[]>(loadFromStorage(STORAGE_KEY, initialTasks))

    const search = ref('')
    const statusFilter = ref<'all' | TaskStatus>('all')
    const priorityFilter = ref<'all' | TaskPriority>('all')

    const isTaskModalOpen = ref(false)
    const editingTaskId = ref<string | null>(null)

    watch(
        tasks,
        value => saveToStorage(STORAGE_KEY, value),
        { deep: true }
    )

    const filteredTasks = computed(() => {
        const searchValue = search.value.trim().toLowerCase()

        return tasks.value.filter(task => {
            const matchesSearch =
                !searchValue ||
                task.title.toLowerCase().includes(searchValue) ||
                task.description.toLowerCase().includes(searchValue)

            const matchesStatus =
                statusFilter.value === 'all' || task.status === statusFilter.value

            const matchesPriority =
                priorityFilter.value === 'all' || task.priority === priorityFilter.value

            return matchesSearch && matchesStatus && matchesPriority
        })
    })

    const selectedTask = computed(() => {
        if (!editingTaskId.value) return null

        return tasks.value.find(task => task.id === editingTaskId.value) ?? null
    })

    const totalTasks = computed(() => tasks.value.length)

    const completedTasks = computed(() =>
        tasks.value.filter(task => task.status === 'done').length
    )

    const highPriorityTasks = computed(() =>
        tasks.value.filter(task => task.priority === 'high').length
    )

    function openCreateTaskModal() {
        editingTaskId.value = null
        isTaskModalOpen.value = true
    }

    function openEditTaskModal(id: string) {
        editingTaskId.value = id
        isTaskModalOpen.value = true
    }

    function closeTaskModal() {
        isTaskModalOpen.value = false
        editingTaskId.value = null
    }

    function createTask(payload: {
        title: string
        description: string
        status: TaskStatus
        priority: TaskPriority
        deadline: string | null
    }) {
        const now = new Date().toISOString()

        tasks.value.unshift({
            id: crypto.randomUUID(),
            title: payload.title,
            description: payload.description,
            status: payload.status,
            priority: payload.priority,
            deadline: payload.deadline,
            createdAt: now,
            updatedAt: now
        })
    }

    function updateTask(
        id: string,
        payload: Partial<Omit<Task, 'id' | 'createdAt' | 'updatedAt'>>
    ) {
        const task = tasks.value.find(item => item.id === id)

        if (!task) return

        Object.assign(task, {
            ...payload,
            updatedAt: new Date().toISOString()
        })
    }

    function deleteTask(id: string) {
        tasks.value = tasks.value.filter(task => task.id !== id)

        if (editingTaskId.value === id) {
            closeTaskModal()
        }
    }

    function clearTasks() {
        tasks.value = []
        closeTaskModal()
    }

    return {
        tasks,
        search,
        statusFilter,
        priorityFilter,
        isTaskModalOpen,
        editingTaskId,
        selectedTask,
        filteredTasks,
        totalTasks,
        completedTasks,
        highPriorityTasks,
        openCreateTaskModal,
        openEditTaskModal,
        closeTaskModal,
        createTask,
        updateTask,
        deleteTask,
        clearTasks
    }
})