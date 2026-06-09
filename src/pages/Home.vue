<script setup>

  import { ref, reactive } from 'vue'
  import contacts from '../contacs.json'

  const currentIndex = ref(0)
  const isEditing = ref(false)

  const nextContact = () => {
  currentIndex.value =
      (currentIndex.value + 1) % contacts.length
}

  const prevContact = () => {
  currentIndex.value =
      (currentIndex.value - 1 + contacts.length) % contacts.length
}
  const editedContact = reactive({
    name: '',
    phone: '',
    description: '',
    avatar: '',
  })

  function startEdit() {
    const current = contacts[currentIndex.value]

    editedContact.name = current.name
    editedContact.phone = current.phone
    editedContact.description = current.description
    editedContact.avatar = current.avatar

    isEditing.value = true
  }

  function saveContact() {
    contacts[currentIndex.value].name = editedContact.name
    contacts[currentIndex.value].phone = editedContact.phone
    contacts[currentIndex.value].description = editedContact.description
    contacts[currentIndex.value].avatar = editedContact.avatar

    isEditing.value = false
  }

  function cancelEdit() {
    isEditing.value = false
  }

  function changeAvatar(event) {
    const file = event.target.files[0]

    if (!file) return

    editedContact.avatar = URL.createObjectURL(file)
  }
  function deleteContact() {
    if (contacts.length === 1) {
      alert('Нельзя удалить последний контакт')
      return
    }

    contacts.splice(currentIndex.value, 1)

    if (currentIndex.value >= contacts.length) {
      currentIndex.value = contacts.length - 1
    }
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
      <router-link to="app2" class="button">Заметки</router-link>
    </button>
  </div>
</header>

  <div class="section-fc">
    <div class="container-fc-left">
      <h1 class="title">
        Ваши контакты
      </h1>

      <button class="button" @click="startEdit">
        Редактировать
      </button>

      <button class="button" @click="deleteContact">
        Удалить
      </button>
    </div>

    <div class="container-fc-right">
      <div class="contact">
        <button class="arrow left" @click="prevContact">
          ←
        </button>
        
        <div class="contact-card">
          <img
              :src="isEditing ? editedContact.avatar : contacts[currentIndex].avatar"
              class="avatar"
              alt="avatar"
          />

          <div v-if="!isEditing">
            <h2>{{ contacts[currentIndex].name }}</h2>

            <p class="phone">
              {{ contacts[currentIndex].phone }}
            </p>

            <div class="description">
              {{ contacts[currentIndex].description }}
            </div>
          </div>

          <div v-else>

            <div class="avatar-edit">
              <label class="avatar-label">
                +
                <input
                    type="file"
                    accept="image/*"
                    @change="changeAvatar"
                    hidden
                >
              </label>
            </div>

            <input
                v-model="editedContact.name"
                class="edit-input1"
            >

            <input
                v-model="editedContact.phone"
                class="edit-input"
            >

            <textarea
                v-model="editedContact.description"
                class="edit-textarea"
            ></textarea>

            <div class="edit-buttons">
              <button class="button" @click="saveContact">
                Сохранить
              </button>

              <button class="button" @click="cancelEdit">
                Отмена
              </button>
            </div>
            </div>
          </div>
        <button class="arrow right" @click="nextContact">
        →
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
.container-fc-left button{
  margin-top: 50px;
  margin-left: 120px;
}
.contact{
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 30px;
  margin-left: 1000px;
  margin-top: -570px;
}

.contact-card{
  width: 500px;
  height: 600px;
  border: 3px solid #C9B1AC;
  border-radius: 40px;
  color: #C9B1AC;
  backdrop-filter: blur(5px);
  position: relative;
}

.avatar{
  width: 160px;
  height: 160px;
  border-radius: 50%;
  object-fit: cover;
  margin-top: 40px;
  text-align: start;
  margin-left: 30px;
}

.contact-card h2{
  font-family: Arsenal;
  font-size: 45px;
  font-weight: normal;

  position: absolute;
  top: 50px;
  left: 240px;

  margin: 0;
  width: 220px;

  text-align: left;
  word-break: break-word;
}
.contact p{
  font-family: Arsenal;
  font-size: 55px;
}

.phone{
  margin-top: 40px;
  text-align: center;
}

.description{
  width: 400px;
  min-height: 180px;
  margin: -10px auto 0;
  border: 2px solid #C9B1AC;
  border-radius: 30px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 35px;
}

.arrow{
  font-family: Arsenal;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  border: 2px solid #C9B1AC;
  background: transparent;
  color: #C9B1AC;
  font-size: 40px;
  cursor: pointer;
}

.arrow:hover{
  background: rgba(255,255,255,0.1);
}

.avatar-edit{
  margin-top: 20px;
  margin-left: -275px;
  text-align: center;
}

.avatar-label{
  display: inline-block;
  padding: 1px 14px;
  border: 2px solid #C9B1AC;
  border-radius: 30px;
  cursor: pointer;
  font-size: 30px;
  color: #C9B1AC;
  position: absolute;
  margin-top: -150px;
  margin-left: -95px;
}
.edit-input1{
  font-family: Arsenal;
  position: absolute;
  margin-top: -290px;
  margin-left: 220px;
  font-size: 25px;
  display: inline-block;
  padding: 20px 20px;
  border: 2px solid #C9B1AC;
  border-radius: 35px;
  cursor: pointer;
  color: #C9B1AC;
  width: 200px;
  background: transparent;
}
.edit-input{
  font-family: Arsenal;
  position: absolute;
  margin-top: -200px;
  margin-left: 220px;
  font-size: 25px;
  display: inline-block;
  padding: 20px 20px;
  border: 2px solid #C9B1AC;
  border-radius: 35px;
  cursor: pointer;
  color: #C9B1AC;
  width: 200px;
  background: transparent;
}
.edit-buttons{
  position: relative;
  text-align: center;
  margin-top: 140px;
}
.edit-textarea{
  font-family: Arsenal;
  position: absolute;
  margin-top: -100px;
  margin-left: 80px;
  font-size: 25px;
  display: inline-block;
  padding: 20px 20px;
  border: 2px solid #C9B1AC;
  border-radius: 35px;
  cursor: pointer;
  color: #C9B1AC;
  width: 300px;
  background: transparent;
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