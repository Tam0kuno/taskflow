<script setup lang="ts">
import type { Task, TaskStatus } from '../types/task'
import { useTasksStore } from '../stores/tasks.store'

defineProps<{
  task: Task
}>()

const tasksStore = useTasksStore()

const statuses: { label: string; value: TaskStatus }[] = [
  { label: 'Backlog', value: 'backlog' },
  { label: 'To Do', value: 'todo' },
  { label: 'In Progress', value: 'in-progress' },
  { label: 'Done', value: 'done' }
]
</script>

<template>
  <article class="task-card">
    <div class="task-card-top">
      <span class="priority" :class="task.priority">
        {{ task.priority }}
      </span>

      <button class="ghost-button" @click="tasksStore.deleteTask(task.id)">
        Delete
      </button>
    </div>

    <h3>{{ task.title }}</h3>
    <p>{{ task.description }}</p>

    <div class="task-meta">
      <span v-if="task.deadline">
        Due {{ task.deadline }}
      </span>

      <select
          :value="task.status"
          @change="tasksStore.updateTask(task.id, {
          status: ($event.target as HTMLSelectElement).value as TaskStatus
        })"
      >
        <option
            v-for="status in statuses"
            :key="status.value"
            :value="status.value"
        >
          {{ status.label }}
        </option>
      </select>
    </div>
  </article>
</template>