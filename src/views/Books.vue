<!-- filepath: d:\HocTap\PTUngDungWeb\project2\frontend\src\views\Books.vue -->
<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2>Available Books</h2>
      <div class="input-group" style="max-width: 300px;">
        <input
          type="text"
          class="form-control"
          placeholder="Search books..."
          v-model="searchTerm"
        >
        <button class="btn btn-outline-secondary" type="button">
          <i class="bi bi-search"></i>
        </button>
      </div>
    </div>

    <div class="row">
      <div
        v-for="book in filteredBooks"
        :key="book._id"
        class="col-md-6 col-lg-4 mb-4"
      >
        <div class="card h-100">
          <div class="card-body">
            <h5 class="card-title">{{ book.title }}</h5>
            <p class="card-text">
              <strong>Author:</strong> {{ book.author }}<br>
              <strong>Category:</strong> {{ book.category }}<br>
              <strong>Year:</strong> {{ book.publishYear }}<br>
              <strong>Available:</strong> {{ book.availableCopies }}/{{ book.totalCopies }}
            </p>
            <p class="card-text text-muted">{{ book.description }}</p>
          </div>
          <div class="card-footer">
            <button
              @click="borrowBook(book._id)"
              class="btn btn-primary w-100"
              :disabled="book.availableCopies === 0 || !isAuthenticated || borrowing"
            >
              <span v-if="borrowing" class="spinner-border spinner-border-sm me-2"></span>
              {{ book.availableCopies === 0 ? 'Not Available' : 'Request to Borrow' }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <div v-if="filteredBooks.length === 0" class="text-center mt-5">
      <i class="bi bi-book display-1 text-muted"></i>
      <h4 class="mt-3">No books found</h4>
      <p class="text-muted">Try adjusting your search criteria</p>
    </div>

    <div v-if="message" class="alert alert-success alert-dismissible fade show mt-3">
      {{ message }}
      <button type="button" class="btn-close" @click="message = ''"></button>
    </div>

    <div v-if="error" class="alert alert-danger alert-dismissible fade show mt-3">
      {{ error }}
      <button type="button" class="btn-close" @click="error = ''"></button>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { booksAPI, borrowAPI } from '../services/api'

export default {
  name: 'Books',
  setup() {
    const books = ref([])
    const searchTerm = ref('')
    const loading = ref(false)
    const borrowing = ref(false)
    const message = ref('')
    const error = ref('')

    const isAuthenticated = computed(() => {
      return localStorage.getItem('token') !== null
    })

    const filteredBooks = computed(() => {
      if (!searchTerm.value) return books.value
      
      const term = searchTerm.value.toLowerCase()
      return books.value.filter(book =>
        book.title.toLowerCase().includes(term) ||
        book.author.toLowerCase().includes(term) ||
        book.category.toLowerCase().includes(term)
      )
    })

    const fetchBooks = async () => {
      try {
        loading.value = true
        const response = await booksAPI.getAvailable()
        books.value = response.data
      } catch (err) {
        error.value = 'Failed to fetch books'
      } finally {
        loading.value = false
      }
    }

    const borrowBook = async (bookId) => {
      if (!isAuthenticated.value) {
        error.value = 'Please login to borrow books'
        return
      }

      try {
        borrowing.value = true
        await borrowAPI.createRequest(bookId)
        message.value = 'Borrow request submitted successfully!'
        fetchBooks() // Refresh books list
      } catch (err) {
        error.value = err.response?.data?.message || 'Failed to submit borrow request'
      } finally {
        borrowing.value = false
      }
    }

    onMounted(() => {
      fetchBooks()
    })

    return {
      books,
      searchTerm,
      loading,
      borrowing,
      message,
      error,
      isAuthenticated,
      filteredBooks,
      borrowBook
    }
  }
}
</script>