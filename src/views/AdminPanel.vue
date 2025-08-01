<!-- filepath: d:\HocTap\PTUngDungWeb\project2\frontend\src\views\AdminPanel.vue -->
<template>
  <div>
    <h2 class="mb-4">Admin Panel</h2>

    <!-- Tabs -->
    <ul class="nav nav-tabs mb-4">
      <li class="nav-item">
        <a
          class="nav-link"
          :class="{ active: activeTab === 'books' }"
          @click="activeTab = 'books'"
          href="#"
        >
          Book Management
        </a>
      </li>
      <li class="nav-item">
        <a
          class="nav-link"
          :class="{ active: activeTab === 'requests' }"
          @click="activeTab = 'requests'"
          href="#"
        >
          Borrow Requests
        </a>
      </li>
    </ul>

    <!-- Book Management Tab -->
    <div v-if="activeTab === 'books'">
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h4>Books</h4>
        <button class="btn btn-primary" @click="showBookModal()">
          <i class="bi bi-plus"></i> Add Book
        </button>
      </div>

      <div class="table-responsive">
        <table class="table table-striped">
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Category</th>
              <th>Available/Total</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="book in books" :key="book._id">
              <td>{{ book.title }}</td>
              <td>{{ book.author }}</td>
              <td>{{ book.category }}</td>
              <td>{{ book.availableCopies }}/{{ book.totalCopies }}</td>
              <td>
                <button
                  class="btn btn-sm btn-outline-primary me-2"
                  @click="showBookModal(book)"
                >
                  Edit
                </button>
                <button
                  class="btn btn-sm btn-outline-danger"
                  @click="deleteBook(book._id)"
                >
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Borrow Requests Tab -->
    <div v-if="activeTab === 'requests'">
      <h4 class="mb-3">Borrow Requests</h4>

      <div class="table-responsive">
        <table class="table table-striped">
          <thead>
            <tr>
              <th>User</th>
              <th>Book</th>
              <th>Status</th>
              <th>Request Date</th>
              <th>Due Date</th>
              <th>Fine</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="request in borrowRequests" :key="request._id">
              <td>{{ request.user.name }}</td>
              <td>{{ request.book.title }}</td>
              <td>
                <span :class="getStatusClass(request.status)">
                  {{ getStatusText(request.status) }}
                </span>
              </td>
              <td>{{ formatDate(request.requestDate) }}</td>
              <td>{{ request.dueDate ? formatDate(request.dueDate) : '-' }}</td>
              <td>
                <span v-if="request.fine > 0" class="text-danger">
                  {{ formatCurrency(request.fine) }}
                </span>
                <span v-else>-</span>
              </td>
              <td>
                <button
                  v-if="request.status === 'pending'"
                  class="btn btn-sm btn-success me-1"
                  @click="approveRequest(request._id)"
                >
                  Approve
                </button>
                <button
                  v-if="request.status === 'approved'"
                  class="btn btn-sm btn-info me-1"
                  @click="markBorrowed(request._id)"
                >
                  Mark Borrowed
                </button>
                <button
                  v-if="request.status === 'borrowed'"
                  class="btn btn-sm btn-warning me-1"
                  @click="markReturned(request._id)"
                >
                  Mark Returned
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Book Modal -->
    <div class="modal fade" id="bookModal" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">{{ editingBook ? 'Edit Book' : 'Add Book' }}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="saveBook">
              <div class="mb-3">
                <label class="form-label">Title</label>
                <input type="text" class="form-control" v-model="bookForm.title" required>
              </div>
              <div class="mb-3">
                <label class="form-label">Author</label>
                <input type="text" class="form-control" v-model="bookForm.author" required>
              </div>
              <div class="mb-3">
                <label class="form-label">ISBN</label>
                <input type="text" class="form-control" v-model="bookForm.isbn" required>
              </div>
              <div class="mb-3">
                <label class="form-label">Category</label>
                <input type="text" class="form-control" v-model="bookForm.category" required>
              </div>
              <div class="mb-3">
                <label class="form-label">Description</label>
                <textarea class="form-control" v-model="bookForm.description" rows="3"></textarea>
              </div>
              <div class="mb-3">
                <label class="form-label">Total Copies</label>
                <input type="number" class="form-control" v-model="bookForm.totalCopies" min="1" required>
              </div>
              <div class="mb-3">
                <label class="form-label">Publish Year</label>
                <input type="number" class="form-control" v-model="bookForm.publishYear" required>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
            <button type="button" class="btn btn-primary" @click="saveBook">Save</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import api from '@/api/axios'
import { Modal } from 'bootstrap'

const authStore = useAuthStore()

// Reactive data
const activeTab = ref('books')
const books = ref([])
const borrowRequests = ref([])
const editingBook = ref(null)
const bookModal = ref(null)

const bookForm = ref({
  title: '',
  author: '',
  isbn: '',
  category: '',
  description: '',
  totalCopies: 1,
  publishYear: new Date().getFullYear()
})

// Lifecycle
onMounted(() => {
  fetchBooks()
  fetchBorrowRequests()
  bookModal.value = new Modal(document.getElementById('bookModal'))
})

// Methods
const fetchBooks = async () => {
  try {
    const response = await api.get('/books')
    books.value = response.data
  } catch (error) {
    console.error('Error fetching books:', error)
  }
}

const fetchBorrowRequests = async () => {
  try {
    // Use the correct admin endpoint for all borrow requests
    const response = await api.get('/borrowings')
    borrowRequests.value = response.data
  } catch (error) {
    console.error('Error fetching borrow requests:', error)
  }
}

const showBookModal = (book = null) => {
  if (book) {
    editingBook.value = book
    bookForm.value = { ...book }
  } else {
    editingBook.value = null
    bookForm.value = {
      title: '',
      author: '',
      isbn: '',
      category: '',
      description: '',
      totalCopies: 1,
      publishYear: new Date().getFullYear()
    }
  }
  bookModal.value.show()
}

const saveBook = async () => {
  try {
    if (editingBook.value) {
      await api.put(`/books/${editingBook.value._id}`, bookForm.value)
    } else {
      await api.post('/books', bookForm.value)
    }
    bookModal.value.hide()
    fetchBooks()
  } catch (error) {
    console.error('Error saving book:', error)
  }
}

const deleteBook = async (bookId) => {
  if (confirm('Are you sure you want to delete this book?')) {
    try {
      await api.delete(`/books/${bookId}`)
      fetchBooks()
    } catch (error) {
      console.error('Error deleting book:', error)
    }
  }
}

const approveRequest = async (requestId) => {
  try {
    await api.put(`/borrow-requests/${requestId}/approve`)
    fetchBorrowRequests()
  } catch (error) {
    console.error('Error approving request:', error)
  }
}

const markBorrowed = async (requestId) => {
  try {
    await api.put(`/borrow-requests/${requestId}/borrow`)
    fetchBorrowRequests()
    fetchBooks()
  } catch (error) {
    console.error('Error marking as borrowed:', error)
  }
}

const markReturned = async (requestId) => {
  try {
    await api.put(`/borrow-requests/${requestId}/return`)
    fetchBorrowRequests()
    fetchBooks()
  } catch (error) {
    console.error('Error marking as returned:', error)
  }
}

const getStatusClass = (status) => {
  const classes = {
    pending: 'badge bg-warning',
    approved: 'badge bg-info',
    borrowed: 'badge bg-primary',
    returned: 'badge bg-success',
    rejected: 'badge bg-danger',
    overdue: 'badge bg-danger'
  }
  return classes[status] || 'badge bg-secondary'
}

const getStatusText = (status) => {
  const texts = {
    pending: 'Pending',
    approved: 'Approved',
    borrowed: 'Borrowed',
    returned: 'Returned',
    rejected: 'Rejected',
    overdue: 'Overdue'
  }
  return texts[status] || status
}

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString()
}

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(amount)
}
</script>

<style scoped>
.nav-tabs .nav-link {
  cursor: pointer;
}

.table th {
  background-color: #f8f9fa;
}

.badge {
  font-size: 0.75em;
}
</style>