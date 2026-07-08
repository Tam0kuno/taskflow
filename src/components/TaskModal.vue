<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useTasksStore } from '../stores/tasks.store'
import type { TaskPriority, TaskStatus } from '../types/task'

const tasksStore = useTasksStore()

const selectedTask = computed(() => tasksStore.selectedTask)
const isEditing = computed(() => Boolean(selectedTask.value))

const title = ref('')
const description = ref('')
const status = ref<TaskStatus>('backlog')
const priority = ref<TaskPriority>('medium')
const deadline = ref('')

watch(
    selectedTask,
    task => {
      title.value = task?.title ?? ''
      description.value = task?.description ?? ''
      status.value = task?.status ?? 'backlog'
      priority.value = task?.priority ?? 'medium'
      deadline.value = task?.deadline ?? ''
    },
    { immediate: true }
)

function submitTask() {
  if (!title.value.trim()) {
    return
  }

  const payload = {
    title: title.value.trim(),
    description: description.value.trim(),
    status: status.value,
    priority: priority.value,
    deadline: deadline.value || null
  }

  if (selectedTask.value) {
    tasksStore.updateTask(selectedTask.value.id, payload)
  } else {
    tasksStore.createTask(payload)
  }

  tasksStore.closeTaskModal()
}

function deleteCurrentTask() {
  if (!selectedTask.value) return

  tasksStore.deleteTask(selectedTask.value.id)
}
</script>

<template>
  <div class="modal-backdrop" @click.self="tasksStore.closeTaskModal">
    <section class="modal">
      <div class="modal-header">
        <div>
          <p class="eyebrow">
            {{ isEditing ? 'Edit task' : 'New task' }}
          </p>

          <h2>
            {{ isEditing ? 'Update task' : 'Create task' }}
          </h2>
        </div>

        <button
            class="icon-button"
            type="button"
            @click="tasksStore.closeTaskModal"
        >
          ×
        </button>
      </div>

      <form class="modal-form" @submit.prevent="submitTask">
        <label>
          Title
          <input
              v-model="title"
              type="text"
              placeholder="Design landing page"
              autofocus
          />
        </label>

        <label>
          Description
          <textarea
              v-model="description"
              placeholder="Add a short task description"
          />
        </label>

        <div class="form-grid">
          <label>
            Status
            <select v-model="status">
              <option value="backlog">Backlog</option>
              <option value="todo">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </label>

          <label>
            Priority
            <select v-model="priority">
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </label>
        </div>

        <label>
          Deadline
          <input
              v-model="deadline"
              type="date"
          />
        </label>

        <div class="modal-actions">
          <button
              v-if="isEditing"
              type="button"
              class="danger-button"
              @click="deleteCurrentTask"
          >
            Delete
          </button>

          <button
              type="button"
              class="secondary-button"
              @click="tasksStore.closeTaskModal"
          >
            Cancel
          </button>

          <button type="submit" class="primary-button">
            {{ isEditing ? 'Save changes' : 'Create task' }}
          </button>
        </div>
      </form>
    </section>
  </div>
</template>