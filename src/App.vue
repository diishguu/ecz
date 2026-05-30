<script setup>
import { ref } from 'vue'
const contacts = [
  {
    id: 1,
    name: "Алиса",
    surname: "Иванова",
    phone: "+7 952 888 88 88",
    description: "Лучший друг",
    avatar: "https://storage.yandexcloud.net/yac-wh-sb-prod-s3-media-03008/uploads/article/93-68f0a0263253e.webp"
  },
  {
    id: 2,
    name: "Андрей",
    surname: "Петров",
    phone: "+7 999 123 45 67",
    description: "Коллега по работе",
    avatar: "https://storage.yandexcloud.net/yac-wh-sb-prod-s3-media-03008/uploads/article/93-68f0a0263253e.webp"
  }
]
const selectedContact = ref(null)

const selectContact = (contact) => {
  selectedContact.value = contact
}
</script>
<template>

  <section class="contacts_section">
    <header class="contacts_header">
     <div class="logo-container">
       <div class="logo">
         <img src="./assets/logo.png" height="150" width="394"/>
       </div>
     </div>
      <div class="search">
        <input
            type="text"
            placeholder="Поиск по контактам"
            class="search-input"
        />
      </div>
      <div class="add-contact">
        <button class="add-btn">+</button>
        <span>Добавить<br/>контакт</span>
      </div>
    </header>

    <div class="contacts_content">
      <div class="contacts">
        <h1 class="contatc-h1">
          Контакты
        </h1>
      </div>
      <div class="contacts-block">
        <div
            v-for="contact in contacts"
            :key="contact.id"
            class="contacts-contact"
        >
          <img
              :src="contact.avatar"
              :alt="contact.name"
              class="contact-avatar"
          />
          <span class="contact-name">
      {{ contact.name }}
    </span>
        </div>
      </div>
    </div>
    <div
        v-if="selectedContact"
        class="contact-card"
    >
      <div class="card-top">
        <div class="card-name">
          {{ selectedContact.name }}
          <br>
          {{ selectedContact.surname }}
        </div>

        <img
            :src="selectedContact.avatar"
            class="card-avatar"
            :alt="selectedContact.name"
        >
      </div>

      <div class="card-phone">
        {{ selectedContact.phone }}
      </div>

      <div class="card-description">
        {{ selectedContact.description }}
      </div>

      <button class="delete-btn">
        Удалить контакт
      </button>
    </div>
  </section>
</template>
<style scoped>

.contacts_section {
  height: 1080px;
  width: 2100px;
  background-color: #CAD7E3;
}
.contacts_header {
  width: 100%;
  height: 250px;
  background: #CAD7E3;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 30px 150px;
  box-sizing: border-box;
}

.logo-container {
  display: flex;
  align-items: flex-start;
  padding: 10px 150px;
}
.logo img {
  display: block;
  object-fit: contain;
}
.search {
  position: absolute;
  top: 32px;
  right: 30px;
}
.search{
  padding: 20px 200px;
}

.search-input {
  width: 620px;
  height: 75px;
  border: 3px solid #111;
  border-radius: 40px;
  background: #abc0d4;
  outline: none;
  padding: 0 28px;
  font-family: "Cormorant Garamond", serif;
  font-size: 28px;
  color: #8EA5BA;
}

.search-input::placeholder {
  color: #61748a;
}

.add-contact {
  position: absolute;
  top: 165px;
  right: 430px;
  display: flex;
  align-items: center;
  gap: 14px;
  font-family: "Cormorant Garamond", serif;
}

.add-btn {
  width: 80px;
  height: 80px;
  border: none;
  border-radius: 50%;
  background: #9db0c4;
  font-size: 58px;
  font-weight: 300;
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.add-btn:hover {
  opacity: 0.9;
}

.add-contact span {
  font-size: 44px;
  line-height: 0.95;
  color: #000;
}
.contacts_content {
  display: flex;
  flex-direction: column;
  margin-left: 20px;
}

.contatc-h1 {
  font-family: "Cormorant Garamond", serif;
  font-size: 72px;
  font-weight: 500;
  text-align: center;
  margin: 0 0 10px;
}

/* Контейнер списка */
.contacts-block {
  width: 520px;
  height: 620px;

  background: transparent;
  border: 2px solid #1b1b1b;
  border-radius: 40px;

  padding: 18px 24px;
  box-sizing: border-box;
}

/* Один контакт */
.contacts-contact {
  display: flex;
  align-items: center;
  gap: 22px;

  padding: 14px 10px;
  position: relative;
}

/* Линия снизу */
.contacts-contact::after {
  content: "";
  position: absolute;
  left: 28px;
  right: 18px;
  bottom: 0;

  height: 2px;
  background: #222;
}

/* Аватар */
.contact-avatar {
  width: 72px;
  height: 72px;

  border-radius: 50%;
  object-fit: cover;

  flex-shrink: 0;
}

/* Имя */
.contact-name {
  font-family: "Cormorant Garamond", serif;
  font-size: 42px;
  font-weight: 500;
  color: #000;
}
.contacts-wrapper {
  display: flex;
  gap: 40px;
  align-items: flex-start;
}

.contacts-contact {
  cursor: pointer;
  transition: 0.2s;
}

.contacts-contact:hover {
  background: rgba(255,255,255,0.2);
  border-radius: 15px;
}

/* Карточка */

.contact-card {
  width: 520px;
  background: #aec0d1;
  border-radius: 45px;
  padding: 25px;
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-name {
  font-size: 58px;
  line-height: 0.95;
  font-family: "Cormorant Garamond", serif;
}

.card-avatar {
  width: 240px;
  height: 240px;
  border-radius: 50%;
  object-fit: cover;
}

.card-phone {
  margin-top: 25px;
  height: 48px;
  border-radius: 24px;
  background: #9eb1c4;
  padding-left: 20px;
  display: flex;
  align-items: center;
  font-size: 32px;
}

.card-description {
  margin-top: 15px;
  min-height: 120px;
  border-radius: 30px;
  background: #9eb1c4;
  padding: 20px;
  font-size: 30px;
}

.delete-btn {
  width: 100%;
  height: 80px;
  margin-top: 25px;
  border: none;
  border-radius: 35px;
  background: #aec0d1;
  font-size: 48px;
  cursor: pointer;
}
</style>