<script setup>
  import { ref } from 'vue'
  import notes from '../../notes.json'

  const notesList = ref(notes)
  const showModal = ref(false)
  const newNote = ref({
      date: '',
      text: ''
    })

    const addNote = () => {
      if (!newNote.value.date || !newNote.value.text) return

      notesList.value.push({
        id: Date.now(),
        date: newNote.value.date,
        text: newNote.value.text
      })

      newNote.value = {
        date: '',
        text: ''
      }

      showModal.value = false
    }

    const deleteNote = (id) => {
      notesList.value = notesList.value.filter(
          note => note.id !== id
      )
    }
</script>

<template>
  <section class="all">
    <header class="section-header">
      <div class="container-header">
        <button class="button">
          <router-link to="app1" class="button">Добавить контакт</router-link>
        </button>

        <h1 class="title">
          CONTACT
        </h1>

        <button class="button">
          <router-link to="/home" class="button">Главная</router-link>
        </button>
      </div>
    </header>

    <div class="section-fc">
      <div class="container-fc-left">
        <h1 class="title">
          Ваши заметки
        </h1>

        <button class="button" @click="showModal = true">
          Добавить
        </button>
      </div>

      <div class="container-fc-right">
        <div
            class="note-card"
            v-for="note in notesList"
            :key="note.id"
        >
          <div class="note-date">
            {{ note.date }}
          </div>

          <div class="note-text">
            {{ note.text }}
          </div>

          <button
              class="delete-note"
              @click="deleteNote(note.id)"
          >
            ×
          </button>
        </div>
      </div>
    </div>
    <div
        v-if="showModal"
        class="modal-overlay"
        @click.self="showModal = false"
    >
      <div class="modal">
        <h2>Новая заметка</h2>

        <input
            v-model="newNote.date"
            type="date"
            class="input"
        >

        <textarea
            v-model="newNote.text"
            class="textarea"
            placeholder="Введите текст заметки"
        ></textarea>

        <div class="modal-buttons">
          <button
              class="button"
              @click="addNote"
          >
            Сохранить
          </button>

          <button
              class="button"
              @click="showModal = false"
          >
            Отмена
          </button>
        </div>
      </div>
    </div>
    <footer class="footer">
      <div class="footer-container">

        <div class="footer-info">
          <h3>CONTACT</h3>
          <p>Удобное приложение для хранения контактов и заметок.</p>
        </div>
        <div class="footer-author">
          <p>© 2026 CONTACT</p>
          <p>Разработано для экзаменационного проекта</p>
        </div>

      </div>
    </footer><footer class="section-footer"></footer>
  </section>
</template>

<style scoped>
.all{
  font-family: Arsenal;
}
@font-face {
  font-family: 'Arsenal';
  src: url('../assets/Arsenal Regular.ttf');
}
.section-fc{
  width: 100%;
  height: 80vh;
  background: url("../assets/bc.png") center/cover no-repeat;
}
.section-header{
  height: 100px;
  background-color: #081F27;
  justify-content: space-around;
}
.container-header{
  display: flex;
  justify-content: space-evenly;
}
.title{
  font-size: 59px;
  color: #C9B1AC;
  margin-top: 15px;
  font-weight: normal;
}
.button{
  font-family: Arsenal;
  background-color: #0D2C36;
  text-decoration: none;
  font-size: 35px;
  border: none;
  border-radius: 35px;
  width: 340px;
  height: 60px;
  margin: 20px auto;
  color: #C9B1AC;
  cursor: pointer;

}
.button:hover{
  background-color: #133845;
  text-decoration: none;
}
.section-fc{
  width: 100%;
  height: 80vh;
  background: url("../assets/bc.png") center/cover no-repeat;
  display: flex;
  justify-content: space-evenly;
}
.container-fc-left{
  display: block;
  padding-top: 200px;
  width: 700px;
}
.container-fc-left h1{
  font-size: 95px;
}
.container-fc-left button{
  margin-top: 50px;
  margin-left: 120px;
}
.container-fc-right{
  width: 550px;
  padding-top: 120px;
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.note-card{
  position: relative;
  padding: 20px;
  border: 2px solid #C9B1AC;
  border-radius: 25px;
  backdrop-filter: blur(8px);
  color: #C9B1AC;
  background: rgba(13,44,54,0.3);
}

.note-date{
  font-size: 20px;
  margin-bottom: 10px;
}

.note-text{
  font-size: 28px;
  line-height: 1.3;
}

.delete-note{
  position: absolute;
  top: 10px;
  right: 15px;
  border: none;
  background: transparent;
  color: #C9B1AC;
  font-size: 30px;
  cursor: pointer;
}

.modal-overlay{
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,.6);
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal{
  font-size: 30px;
  font-family: Arsenal;
  width: 500px;
  padding: 30px;
  border-radius: 25px;
  background: #0D2C36;
  color: #C9B1AC;
  display: flex;
  flex-direction: column;
  gap: 20px;
  text-align: center;
}

.input,
.textarea{
  width: 90%;
  border: 2px solid #C9B1AC;
  border-radius: 15px;
  padding: 12px;
  font-size: 20px;
  background: transparent;
  color: #C9B1AC;
  font-family: Arsenal;
  margin-left: 10px;
}

.textarea{
  min-height: 150px;
  resize: none;
}

.modal-buttons{
  display: flex;
  justify-content: space-between;
}

.save-btn,
.cancel-btn{
  width: 180px;
  height: 50px;
  border: none;
  border-radius: 20px;
  background: #081F27;
  color: #C9B1AC;
  font-size: 20px;
  cursor: pointer;
}
.footer{
  width: 100%;
  background: #081F27;
  border-top: 2px solid #C9B1AC;
  padding: 25px 0;
  font-family: Arsenal;
}

.footer-container{
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #C9B1AC;
}
.footer-info h3{
  font-size: 32px;
  margin-bottom: 10px;
  font-weight: normal;
}
.footer-info p,
.footer-author p{
  font-size: 18px;
}

.footer-author{
  text-align: right;
}
</style>