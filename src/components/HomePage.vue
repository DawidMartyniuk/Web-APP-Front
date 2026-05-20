<template>
  <v-app class="dashboard-bg">
    <v-container fluid class="pa-0">
      <v-row no-gutters>
        <!-- Nawigacja boczna -->
        <v-col cols="auto">
          <NavigationDrawer />
        </v-col>

        <!-- TODO  Zaimplementować strzałek do rozwijania sekcji pokazywania więcej szczegółów -->
        <v-col class="main-content-area pa-6">
          <v-container>
            <!-- Alert powitalny -->
            <v-row v-if="welcomeAlert" justify="center">
              <v-col cols="12">
                <v-alert
                  type="info"
                  color="blue-grey darken-3"
                  dismissible
                  border="left"
                  elevation="2"
                  v-model="welcomeAlert"
                  class="white--text"
                >
                  Witaj z powrotem, <strong>{{ userName }}</strong>! Miłego dnia pracy.
                </v-alert>
              </v-col>
            </v-row>

            <!-- Kafelki ze Statystykami (KPI Dashboard) - to robi wrażenie na rekruterze -->
            <v-row class="mb-6">
              <v-col cols="12" sm="4">
                <v-card class="stat-card" outlined>
                  <v-list-item twin>
                    <v-list-item-avatar color="blue lighten-5" rounded size="48">
                      <v-icon color="blue">mdi-account-multiple</v-icon>
                    </v-list-item-avatar>
                    <v-list-item-content>
                      <v-list-item-subtitle class="grey--text text--darken-1">Klienci</v-list-item-subtitle>
                      <v-list-item-title class="text-h5 font-weight-bold">{{ clientsCount }}</v-list-item-title>
                    </v-list-item-content>
                  </v-list-item>
                </v-card>
              </v-col>
              <v-col cols="12" sm="4">
                <v-card class="stat-card" outlined>
                  <v-list-item twin>
                    <v-list-item-avatar color="green lighten-5" rounded size="48">
                      <v-icon color="green">mdi-folder-open</v-icon>
                    </v-list-item-avatar>
                    <v-list-item-content>
                      <v-list-item-subtitle class="grey--text text--darken-1">Aktywne Projekty</v-list-item-subtitle>
                      <v-list-item-title class="text-h5 font-weight-bold">{{ projectsCount }}</v-list-item-title>
                    </v-list-item-content>
                  </v-list-item>
                </v-card>
              </v-col>
              <v-col cols="12" sm="4">
                <v-card class="stat-card" outlined>
                  <v-list-item twin>
                    <v-list-item-avatar color="amber lighten-5" rounded size="48">
                      <v-icon color="amber darken-2">mdi-calculator</v-icon>
                    </v-list-item-avatar>
                    <v-list-item-content>
                      <v-list-item-subtitle class="grey--text text--darken-1">Estymacje (Suma)</v-list-item-subtitle>
                      <v-list-item-title class="text-h5 font-weight-bold">{{ totalEstimationsSum }}</v-list-item-title>
                    </v-list-item-content>
                  </v-list-item>
                </v-card>
              </v-col>
            </v-row>

            <!-- Sekcja nawigacyjna (Główne moduły jako interaktywne karty) -->
            <v-row>
              <v-col cols="12">
                <h2 class="text-h5 font-weight-bold mb-4 grey--text text--darken-3">Szybkie Zarządzanie</h2>
              </v-col>
              
              <!-- Karta Klienci -->
              <v-col cols="12" md="4">
                <v-hover v-slot="{ hover }">
                  <v-card
                    :elevation="hover ? 6 : 2"
                    class="nav-card pa-4 transition-swing"
                    @click="goToListClients"
                    rounded="lg"
                  >
                    <v-img :src="user" height="120" contain class="mb-4"></v-img>
                    <v-card-title class="justify-center font-weight-bold text-subtitle-1">Baza Klientów</v-card-title>
                    <v-card-text class="text-center grey--text">
                      Zarządzaj kartotekotekami klientów, sprawdzaj dane adresowe i historię kontaktu.
                    </v-card-text>
                    <v-card-actions class="justify-center">
                      <v-btn color="primary" text font-weight-bold>Otwórz listę <v-icon right>mdi-arrow-right</v-icon></v-btn>
                    </v-card-actions>
                  </v-card>
                </v-hover>
              </v-col>

              <!-- Karta Projekty -->
              <v-col cols="12" md="4">
                <v-hover v-slot="{ hover }">
                  <v-card
                    :elevation="hover ? 6 : 2"
                    class="nav-card pa-4 transition-swing"
                    @click="goToListProjects"
                    rounded="lg"
                  >
                    <v-img :src="project" height="120" contain class="mb-4"></v-img>
                    <v-card-title class="justify-center font-weight-bold text-subtitle-1">Projekty CRM</v-card-title>
                    <v-card-text class="text-center grey--text">
                      Śledź etapy realizacji projektów, przypisuj budżety i kontroluj terminy.
                    </v-card-text>
                    <v-card-actions class="justify-center">
                      <v-btn color="primary" text font-weight-bold>Otwórz listę <v-icon right>mdi-arrow-right</v-icon></v-btn>
                    </v-card-actions>
                  </v-card>
                </v-hover>
              </v-col>

              <!-- Karta Estymacje -->
              <v-col cols="12" md="4">
                <v-hover v-slot="{ hover }">
                  <v-card
                    :elevation="hover ? 6 : 2"
                    class="nav-card pa-4 transition-swing"
                    @click="goToListEstimations"
                    rounded="lg"
                  >
                    <v-img :src="estimation" height="120" contain class="mb-4"></v-img>
                    <v-card-title class="justify-center font-weight-bold text-subtitle-1">Kalkulator Estymacji</v-card-title>
                    <v-card-text class="text-center grey--text">
                      Twórz, edytuj i wysyłaj wyceny budżetowe dla nowych wymagań funkcjonalnych.
                    </v-card-text>
                    <v-card-actions class="justify-center">
                      <v-btn color="primary" text font-weight-bold>Otwórz listę <v-icon right>mdi-arrow-right</v-icon></v-btn>
                    </v-card-actions>
                  </v-card>
                </v-hover>
              </v-col>
            </v-row>
          </v-container>
        </v-col>
      </v-row>
    </v-container>
  </v-app>
</template>

<script>
import user from "@/assets/user.png";
import project from "@/assets/project.png";
import estimation from "@/assets/budgeting.png";
import woman from "@/assets/woman.png";
import axios from "axios";
import NavigationDrawer from "@/components/NavigationDrawer.vue";
import CryptoJS from "crypto-js";
import { dataCache } from "@/services/dataCache"; 

const encryptionKey = "V3ryS3cur3K3y#2024!";

export default {
  name: "HomePageComponent",
  components: {
    NavigationDrawer,
  },
  data() {
    return {
      user: user,
      project: project,
      estimation: estimation,
      woman: woman,
      isHovered: false,
      welcomeAlert: false,
      userName: "",
      alertShown: false,
      token: false,
      clientsCount: 0,
      projectsCount: 0,
      totalEstimationsSum: "0",
    };
  },
  created() {
    this.fetchUserData();
    this.LoadDasboardData();
  },

  methods: {
    async LoadDasboardData() {
      const clients = await dataCache.getClients();
      this.clientsCount = clients.length;

      const projects = await dataCache.getProjects();
      this.projectsCount = projects.length;

      const estimations = await dataCache.getEstimations();
      const sum = estimations.reduce((acc, est)=> acc + (parseFloat(est.amount) || 0), 0);
      
    this.totalEstimationsSum = new Intl.NumberFormat("pl-PL").format(sum);
    },
     

       
    async fetchUserData() {
      try {
        const encryptedData = localStorage.getItem(encryptionKey);

        const bytes = CryptoJS.AES.decrypt(encryptedData, encryptionKey);
        const user_information = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));

        const token = localStorage.getItem("jwt_token");

        if (user_information) {
          const userDataObject = JSON.parse(user_information);
          this.userName = userDataObject.name;
        } else {
          console.error("User information not found in localStorage.");
        }
        if (!token) {
          console.error("No token found. User is not logged in.");
          return;
        }
        const response = await axios.get("http://127.0.0.1:8000/users", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.status === 200 && !localStorage.getItem("alertShown")) {
          this.welcomeAlert = true;
          localStorage.setItem("alertShown", "true");
          setTimeout(() => {
            this.welcomeAlert = false;
          }, 3000);
        } else {
          console.error("Failed to fetch user data:");
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    },
    goToListClients() {
     // const token = localStorage.getItem("jwt_token");
    //  if (token) {
        this.$router.push("/listClients");
    //  } else {
    // //   this.goToLogin();
     // }
    },
    goToListProjects() {
     // const token = localStorage.getItem("jwt_token");
    //  if (token) {
        this.$router.push("/listProjects");
     // } else {
     //   this.goToLogin();
     // }
    },
    goToListEstimations() {
     // const token = localStorage.getItem("jwt_token");
     // if (token) {
        this.$router.push("/listEstimations");
     // } else {
      //  this.goToLogin();
      //}
    },
    goToLogin() {
      this.$router.push("/login");
    },
    goToRegister() {
      this.$router.push("/register");
    },
    toggleHover(value) {
      this.isHovered = value;
    },
  //   async deleteItem(item) {
  //   try {
  //     await axios.delete(`http://127.0.0.1:8000/clients/${item.id}`);
  //     await dataCache.getClients(true); // Wymuś odświeżenie cache klientów
  //     this.fetchClients();
  //   } catch (error) {
  //     console.error("Error deleting client:", error);
  //   }
  // },
    async logout() {
      try {
        const token = localStorage.getItem("jwt_token");

        if (!token) {
          console.error("No token found. User is not logged in.");
          return;
        }

        const response = await axios.post(
          "http://127.0.0.1:8000/logout",
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.status === 200) {
          console.log("Logout successful:", response.data);
          localStorage.removeItem("jwt_token");
          dataCache.clear();
          this.$router.push("/login");
          localStorage.removeItem("alertShown");
        } else {
          console.error("Logout failed:", response.data);
        }
      } catch (error) {
        console.error("Logout error:", error);
      }
    },
  },
};
</script>

<style>
.dashboard-bg {
  background-color: #f4f6fa !important;
}

.main-content-area {
  background-color: #f4f6fa;
  min-height: 100vh;
}

.stat-card {
  background-color: #ffffff;
  border-radius: 12px !important;
  border: 1px solid #e3e8f0 !important;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.nav-card {
  background-color: #ffffff !important;
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  cursor: pointer;
  border: 1px solid #e3e8f0 !important;
}

.nav-card:hover {
  background-color: #ffffff !important;
  border-color: #1976d2 !important;
}

.transition-swing {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.headline {
  justify-content: center;
}

.v-card {
  margin: 20px;
  text-align: center;
  padding: 30px;
  background-color: #f9f9f9;
}

.flex-container {
  display: flex;
  justify-content: space-around;
  flex-wrap: wrap;
  gap: 40px;
}

.flex-column-center {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.flex-item {
  margin: 10px;
}

.image-item {
  max-width: 100px;
  margin-top: 10px;
}

.image-woman {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  transition: all 0.3s ease;
  overflow: hidden;
}

.image-woman-large {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  transition: all 0.3s ease;
  overflow: hidden;
}

.subtitle-1 {
  font-size: 14px;
  font-weight: bold;
}

.position-relative {
  position: relative;
}

.user-info {
  position: absolute;
  bottom: -40px;
  left: 50%;
  transform: translateX(-50%);
  background-color: white;
  padding: 5px 10px;
  border-radius: 8px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  display: none;
}

.v-navigation-drawer:hover .image-woman {
  width: 100px;
  height: 100px;
}
</style>
