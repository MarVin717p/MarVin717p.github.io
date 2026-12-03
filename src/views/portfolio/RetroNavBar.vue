<template>
  <div id="retro-navbar" class="sticky top-0 z-[1000] animate-slide-down w-full max-w-full bg-[#7a6c53] pt-[2px] px-[2px] border-b-2 border-[#7a6c53]">
    
    <div class="w-full bg-[#b8a27d] pt-[2px] px-[2px] pb-0">
      
      <nav class="!m-0 !p-0 !border-none !shadow-none !rounded-none w-full max-w-full flex flex-col border-t-2 border-x-2 border-b-0 border-[#7a6c53] bg-[#eadabd]">
        
        <!-- BARRA DE TÍTULO ESTILO WINDOWS (Cambia si estamos viendo un proyecto) -->
        <div class="bg-[#16483c] flex items-center justify-between px-2 py-[2px] border-b-2 border-[#222] min-h-[34px]">
          
          <!-- Lado Izquierdo -->
          <div v-if="projectMode" class="flex items-center">
            <button @click="$emit('close-project')" class="bg-[#eadabd] border-[2px] border-[#222] font-sans font-bold text-[11px] px-2 py-[2px] shadow-[inset_1px_1px_0px_#fff,inset_-1px_-1px_0px_#a19076] active:shadow-[inset_1px_1px_0_#a19076,inset_-1px_-1px_0_#fff] outline-none cursor-pointer flex items-center gap-1 hover:bg-[#d6c7b3]">
              <span><svg xmlns="http://www.w3.org/2000/svg" viewBox="1 1 18 18" height="18px" width="18px" fill="#000000"><path d="M6,16V14.5h6q1.04,0 1.77-0.73T14.5,12t-0.73-1.77T12,9.5H6.88l1.94,1.94L7.75,12.5L4,8.75L7.75,5L8.81,6.06L6.88,8H12q1.67,0 2.83,1.17T16,12t-1.17,2.83T12,16H6Z"/></svg></span> Volver a proyectos
            </button>
          </div>
          <div v-else class="flex items-center gap-1">
            <span aria-hidden="true" class="text-sm mt-[2px] text-white font-bold font-sans">Portfolio.exe</span> 
          </div>

          <!-- Centro (Título del Proyecto) -->
          <div v-if="projectMode" class="hidden sm:flex flex-grow justify-center items-center text-[#f4efe1] font-sans text-[12px] font-bold tracking-wide">
            <span class="bg-[#c8b99c] text-[#222] px-1 border border-[#222] text-[9px] mr-2 flex items-center h-[14px]">▒</span> 
            {{ projectTitle }}
          </div>
          
          <!-- Lado Derecho: Controles -->
          <div class="flex gap-[2px]">
            <button class="retro-control-btn" aria-label="Minimize"><span class="mt-[-8px]">_</span></button>
            <button class="retro-control-btn" aria-label="Maximize"><span class="mt-[-2px]">☐</span></button>
            <button @click="projectMode ? $emit('close-project') : null" class="retro-control-btn" aria-label="Close"><span class="mt-[-2px]">X</span></button>
          </div>
        </div>

        <!-- CONTENIDO DEL NAVBAR (Se oculta en modo Proyecto) -->
        <div v-show="!projectMode" class="flex flex-col md:flex-row justify-between items-center px-4 md:px-5 py-3 bg-[#eadabd]">
          
          <!-- Logo y botón Menú Móvil -->
          <div class="w-full md:w-auto flex justify-between items-center">
            <div class="flex items-center gap-2 cursor-default">
              <div class="w-[25px] sm:w-[30px] flex justify-center flex-shrink-0">
                <img :src="imgIconoVentana" alt="Inicio" class="w-[20px] sm:w-[24px] object-contain" />
              </div>
              <h1 class="font-['VT323'] !text-4xl text-[#16483c] tracking-wider m-0 [text-shadow:1px_1px_0px_#fff]">
                PORTFOLIO<span class="!text-[#800000]">.EXE</span>
              </h1>
            </div>

            <button 
              @click="toggleMenu"
              :class="['md:hidden font-[\'VT323\'] !text-[20px] px-3 py-1 outline-none flex items-center gap-2', isMenuOpen ? 'btn-nav-active' : 'btn-nav-normal']"
            >
              Menú <span class="text-[12px] mt-[2px] leading-none">{{ isMenuOpen ? '▲' : '▼' }}</span>
            </button>
          </div>

          <!-- Enlaces Escritorio -->
          <div class="hidden md:flex flex-wrap justify-center gap-3 mt-4 md:mt-0">
            <template v-for="link in navLinks" :key="link.id">
              <button 
                @click="handleScroll(link.id)" 
                :class="[activeSection === link.id ? 'btn-nav-active' : 'btn-nav-normal hover:!text-[#800000]', 'font-[\'VT323\'] !text-[22px] flex items-center justify-center gap-2 px-4 py-1 cursor-pointer outline-none transition-colors']"
              >
                <img :src="link.icon" :alt="link.text" class="nav-icon object-contain" aria-hidden="true" /> 
                {{ link.text }}
              </button>
            </template>
          </div>
        </div>

        <!-- MENÚ DESPLEGABLE MÓVIL (Se oculta en modo Proyecto) -->
        <div v-show="!projectMode && isMenuOpen" class="md:hidden w-full bg-[#eadabd] border-t-2 border-dotted border-[#bcae96] p-4 flex flex-col gap-3 shadow-[inset_0px_3px_5px_rgba(0,0,0,0.05)]">
          <template v-for="link in navLinks" :key="`mobile-${link.id}`">
            <button 
              @click="handleScroll(link.id)" 
              :class="[activeSection === link.id ? 'btn-nav-active' : 'btn-nav-normal hover:!text-[#800000]', 'font-[\'VT323\'] !text-[22px] flex items-center justify-start gap-2 px-4 py-2 cursor-pointer outline-none transition-colors w-full']"
            >
              <img :src="link.icon" :alt="link.text" class="nav-icon object-contain" aria-hidden="true" /> 
              {{ link.text }}
            </button>
          </template>
        </div>

      </nav>

    </div>
  </div>
</template>

<script setup>
import { ref, nextTick } from 'vue'

// Props para detectar si estamos en la vista de un proyecto
const props = defineProps({
  projectMode: { type: Boolean, default: false },
  projectTitle: { type: String, default: '' }
})

// Emitir evento para volver al inicio
const emit = defineEmits(['close-project'])

// Importamos las imágenes
import imgIconoVentana from './icons/iconoDeVentana.webp' 
import iconInicio from './icons/inicio.webp'
import iconProyectos from './icons/proyectos.webp'
import iconTecnologias from './icons/tecnologias.webp'
import iconSobreMi from './icons/sobreMi.webp'
import iconContacto from './icons/contacto.webp'

const activeSection = ref('inicio')
const isMenuOpen = ref(false)

const navLinks = [
  { id: 'inicio', text: 'Inicio', icon: iconInicio },
  { id: 'proyectos', text: 'Proyectos', icon: iconProyectos },
  { id: 'tecnologias', text: 'Tecnologías', icon: iconTecnologias },
  { id: 'sobre-mi', text: 'Sobre mí', icon: iconSobreMi },
  { id: 'contacto', text: 'Contacto', icon: iconContacto }
]

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const handleScroll = async (id) => {
  // Si estamos en un proyecto, primero lo cerramos
  if (props.projectMode) {
    emit('close-project')
    await nextTick()
  }

  activeSection.value = id
  isMenuOpen.value = false 
  
  await nextTick()
  
  setTimeout(() => {
    const element = document.getElementById(id)
    const navbar = document.getElementById('retro-navbar')
    
    if (element) {
      const navHeight = navbar ? navbar.offsetHeight : 100
      const margenExtra = 20
      const yOffset = -(navHeight + margenExtra)
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }, 50)
}
</script>

<style scoped>
/* Las animaciones y estilos de RetroNavBar se mantienen iguales */
.animate-slide-down { animation: slideDown 0.6s cubic-bezier(0.25, 1, 0.5, 1) forwards; }
@keyframes slideDown { from { transform: translateY(-100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }

.retro-control-btn { width: 18px; height: 18px; background-color: #eadabd; border: 1px solid #222; display: flex; align-items: center; justify-content: center; font-family: Arial, sans-serif; font-size: 10px; font-weight: bold; color: #222; cursor: pointer; box-shadow: inset 1px 1px 0px #ffffff, inset -1px -1px 0px #888; padding: 0; outline: none; }
.retro-control-btn:active { box-shadow: inset 1px 1px 0px #888, inset -1px -1px 0px #ffffff; padding-top: 2px; padding-left: 2px; }

.btn-nav-normal { background-color: #eadabd !important; color: #222 !important; border: 1px solid #222 !important; box-shadow: inset 2px 2px 0px #ffffff, inset -2px -2px 0px #bcae96, 3px 3px 0px #a19076 !important; transition: transform 0.15s ease, box-shadow 0.15s ease; }
.btn-nav-normal:hover { transform: translate(-1px, -1px); box-shadow: inset 2px 2px 0px #ffffff, inset -2px -2px 0px #bcae96, 4px 4px 0px #a19076 !important; }
.btn-nav-normal:active { transform: translate(2px, 2px); box-shadow: inset 2px 2px 0px #bcae96, inset -2px -2px 0px #ffffff, 1px 1px 0px #a19076 !important; }

.btn-nav-active { background-color: #d6c7b3 !important; color: #800000 !important; border: 1px solid #222 !important; font-weight: bold; transform: translate(2px, 2px); box-shadow: inset 2px 2px 0px #bcae96, inset -2px -2px 0px #ffffff, 1px 1px 0px #a19076 !important; }

.nav-icon { width: 40px; height: 40px; }
</style>