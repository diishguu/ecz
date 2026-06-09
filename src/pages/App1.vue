<script setup>
import { reactive } from 'vue'
import contacts from '@/contacs.json'

const newContact = reactive({
  name: '',
  phone: '',
  description: '',
  avatar: ''
})

function changeAvatar(event) {
  const file = event.target.files[0]

  if (!file) return

  newContact.avatar = URL.createObjectURL(file)
}

function addContact() {
  if (!newContact.name || !newContact.phone) {
    alert('Заполните имя и телефон')
    return
  }

  contacts.push({
    id: contacts.length + 1,
    name: newContact.name,
    phone: newContact.phone,
    description: newContact.description,
    avatar: newContact.avatar || 'https://via.placeholder.com/150'
  })

  alert('Контакт добавлен')

  newContact.name = ''
  newContact.phone = ''
  newContact.description = ''
  newContact.avatar = ''
}
</script>

<template>
  <section class="all">
    <header class="section-header">
      <div class="container-header">
        <button class="button">
          <router-link to="/home" class="button">Главная</router-link>
        </button>

        <h1 class="title">
          CONTACT
        </h1>

        <button class="button">
          История звонков
        </button>
      </div>
    </header>

    <div class="section-fc">
      <div class="container-fc-left">
        <h1 class="title">
          Добавить контакт
        </h1>
      </div>
    </div>

    <div class="container-fc-right">
      <div class="contact">
        <div class="contact-card">
          <img
              :src="newContact.avatar || 'https://via.placeholder.com/150'"
              class="avatar"
              alt="avatar"
          >

          <label class="avatar-label">
            +
            <input
                type="file"
                accept="image/*"
                @change="changeAvatar"
                hidden
            >
          </label>

          <input
              v-model="newContact.name"
              placeholder="Имя"
              class="contact-input"
          >

          <input
              v-model="newContact.phone"
              placeholder="Телефон"
              class="contact-input"
          >

          <textarea
              v-model="newContact.description"
              placeholder="Описание"
              class="contact-textarea"
          ></textarea>

          <button
              class="button"
              @click="addContact"
          >
            Добавить контакт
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
.container-fc-left{
  display: block;
  margin-left: 300px;
  padding-top: 200px;
  width: 700px;
}
.container-fc-left h1{
  font-size: 95px;
}

.contact{
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 30px;
  margin-left: 1000px;
  margin-top: -670px;
}

.contact-card{
  width: 500px;
  height: 500px;
  border: 3px solid #C9B1AC;
  border-radius: 40px;
  color: #C9B1AC;
  backdrop-filter: blur(5px);
}
.contact-card {
  width: 500px;
  min-height: 550px;
  border: 3px solid #C9B1AC;
  border-radius: 40px;
  backdrop-filter: blur(5px);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 30px;
  gap: 20px;
}

.avatar {
  width: 140px;
  height: 140px;
  border-radius: 100%;
  object-fit: cover;
  border: 3px solid #C9B1AC;
}

.avatar-label {
  width: 40px;
  height: 40px;
  border: 2px solid #C9B1AC;
  border-radius: 50%;
  color: #C9B1AC;
  font-size: 30px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  margin-top: -60px;
  margin-left: 140px;
  background: rgba(13, 44, 54, 0.8);
}

.contact-input {
  width: 85%;
  height: 60px;
  border: 2px solid #C9B1AC;
  border-radius: 30px;
  background: transparent;
  color: #C9B1AC;
  font-size: 24px;
  font-family: Arsenal;
  padding: 0 20px;
  outline: none;
}

.contact-input::placeholder {
  color: rgba(201, 177, 172, 0.7);
}

.contact-textarea {
  width: 85%;
  height: 150px;
  border: 2px solid #C9B1AC;
  border-radius: 30px;
  background: transparent;
  color: #C9B1AC;
  font-size: 24px;
  font-family: Arsenal;
  padding: 15px 20px;
  resize: none;
  outline: none;
}

.contact-textarea::placeholder {
  color: rgba(201, 177, 172, 0.7);
}

.contact-input:focus,
.contact-textarea:focus {
  border-color: #e6d2ce;
}

.contact-card .button {
  width: 300px;
  margin-top: 10px;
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