<template>
  <div class="font-['VT323'] text-[20px] min-h-screen bg-[#eadecd] bg-cuadricula text-[#222] relative">
    
    <header class="sticky top-0 z-[1000] w-full">
      <RetroNavBar 
        :projectMode="!!selectedProject" 
        :projectTitle="selectedProject ? `${selectedProject.titulo} - ${selectedProject.descripcionCorta}` : ''"
        @close-project="cerrarProyecto" 
      />
    </header>

    <main class="animate-slide-up w-full flex-grow relative flex flex-col p-0 overflow-x-hidden">
      <div class="retro-window-frame w-full flex flex-col relative z-10 -mt-[2px]">
        
        <!-- =======================================================
             VISTA PRINCIPAL (Se muestra si no hay un proyecto seleccionado)
             ======================================================= -->
        <div v-if="!selectedProject">
          
          <!-- SECCIÓN DE INICIO REDISEÑADA -->
          <section id="inicio" class="w-full relative flex flex-col pt-6 md:pt-10 fade-in-section overflow-visible">
            
            <!-- ==========================================
                 ASSETS FLOTANTES (Escritorio: Intactos / Celular: Ocultos)
                 ========================================== -->
            <div class="hidden lg:block absolute inset-0 w-full max-w-[1400px] mx-auto h-full pointer-events-none z-10">
              <!-- Estantería -->
              <img :src="imgEstanteria" class="absolute top-[2%] right-[-5px] xl:right-[-15px] w-[130px] xl:w-[150px] drop-shadow-2xl" alt="Estantería" />
              
              <!-- Nota (Plan del día) -->
              <img :src="imgNotita" class="absolute top-[6%] xl:top-[4%] right-[120px] xl:right-[130px] w-[130px] xl:w-[130px] drop-shadow-lg transition-transform hover:scale-105 hover:rotate-2 pointer-events-auto cursor-pointer" alt="Plan del día" />
              
              <!-- PopUp Cafe -->
              <img :src="imgPopUpCafe" class="absolute top-[25%] xl:top-[10%] right-[310px] xl:right-[325px] w-[180px] xl:w-[210px] drop-shadow-xl transition-transform hover:scale-105 pointer-events-auto cursor-pointer" alt="Cafe.exe" />
              
              <!-- PopUp Jueguito -->
              <img :src="imgPopUpJueguito" class="absolute bottom-[40%] xl:bottom-[40%] right-[450px] xl:right-[450px] w-[200px] xl:w-[200px] drop-shadow-xl transition-transform hover:scale-105 pointer-events-auto cursor-pointer" alt="JuegoGuardado.sav" />
            </div>

            <!-- TEXTOS Y BOTONES -->
            <div class="w-full max-w-[1400px] mx-auto pl-4 pr-4 md:pl-10 lg:pl-12 xl:pl-6 relative z-30 flex-shrink-0 pb-0">
              <div class="max-w-[100%] sm:max-w-[480px] xl:max-w-[550px] bg-transparent p-0 border-none shadow-none">
                
                <h1 class="text-[3.8rem] sm:text-[4.5rem] md:text-[5rem] xl:text-[5.5rem] text-[#222] leading-[0.85] m-0 tracking-tight [text-shadow:2px_2px_0px_#fff]">
                  Hola, Soy Marco
                </h1>
                
                <!-- Línea punteada expandida -->
                <div class="border-b-[3px] border-dotted border-[#a3957a] mb-3 pb-2 w-[90%] md:w-full lg:w-[125%] xl:w-[135%]">
                  <h2 class="text-xl sm:text-2xl md:text-3xl xl:text-4xl text-[#16483c] mt-2 mb-0 tracking-wide font-bold">
                    Ingeniería en Sistemas Computacionales
                  </h2>
                </div>
                
                <p class="text-base sm:text-lg xl:text-xl leading-snug md:leading-relaxed mb-4 font-semibold text-[#333]">
                  Apasionado por escribir código y transformar la lógica en experiencias interactivas modernas. 
                  Disfruto desarrollar soluciones web escalables y diseñar interfaces estructuradas, 
                  manteniendo siempre una curiosidad constante por construir herramientas desde cero.
                </p>
                
                <div class="flex flex-wrap gap-4 mt-2">
                  <button @click="handleScroll('proyectos')" class="btn-retro-primary font-['VT323'] !text-[20px] sm:!text-[22px] !px-6 sm:!px-8 !py-1 cursor-pointer flex items-center justify-center gap-2 outline-none relative z-30">
                    <span class="text-[16px] sm:text-[18px] mt-[2px]"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" height="20px" width="20px" fill="#FFFFFF"><path d="M13.35,15.35Q13.5,15.21 13.5,15t-0.15-0.35T13,14.5t-0.35,0.15T12.5,15t0.15,0.35T13,15.5t0.35-0.15Zm2,0Q15.5,15.21 15.5,15t-0.15-0.35T15,14.5t-0.35,0.15T14.5,15t0.15,0.35T15,15.5t0.35-0.15Zm2,0Q17.5,15.21 17.5,15t-0.15-0.35T17,14.5t-0.35,0.15T16.5,15t0.15,0.35T17,15.5t0.35-0.15ZM4.5,17q-0.62,0-1.06-0.44T3,15.5V4.5Q3,3.88 3.44,3.44T4.5,3h11q0.62,0 1.06,0.44T17,4.5V9.88q-0.36-0.12-0.73-0.21T15.5,9.54V4.5H4.5v11H9.52q0.04,0.41 0.12,0.78T9.85,17H4.5Zm0-2q0,0.15 0,0.27t0,0.23V4.5V9.54q0-0.03 0-0.03t0-0.01t0,1.61T4.5,15ZM6,14H9.58q0.08-0.4 0.21-0.77t0.29-0.73H6V14Zm0-3.25h5.5q0.54-0.42 1.17-0.72T14,9.6V9.25H6v1.5ZM6,7.5h8V6H6V7.5ZM15,19q-1.66,0-2.83-1.17T11,15t1.17-2.83T15,11t2.83,1.17T19,15t-1.17,2.83T15,19Z"/></svg></span> Ver proyectos
                  </button>
                  <button @click="handleScroll('contacto')" class="btn-retro-secondary font-['VT323'] !text-[20px] sm:!text-[22px] !px-4 sm:!px-6 !py-1 cursor-pointer flex items-center justify-center gap-2 outline-none relative z-30">
                    <img :src="imgContactar" alt="Contactar" class="w-[24px] sm:w-[28px] h-[24px] sm:h-[28px] object-contain mt-[1px]" /> Contactar
                  </button>
                  <button @click="descargarCV" class="btn-retro-secondary font-['VT323'] !text-[20px] sm:!text-[22px] !px-4 sm:!px-6 !py-1 cursor-pointer flex items-center justify-center gap-2 outline-none relative z-30">
                    <img :src="imgCV" alt="CV" class="w-[24px] sm:w-[28px] h-[24px] sm:h-[28px] object-contain mt-[1px]" /> CV
                  </button>
                </div>

              </div>
            </div>
            
            <!-- ESCRITORIO AL FONDO -->
            <!-- En celular se ocultaron los popups y se bajó un poquito más (-mt-16 sm:-mt-24), mientras que en PC (lg y xl) se respeta tu -mt-55 exacto -->
            <div class="w-full relative z-20 flex justify-center items-end pointer-events-none -mt-16 sm:-mt-24 lg:-mt-55">
              <img :src="imgEscritorio" alt="Escritorio Retro" class="w-full h-auto max-w-[1500px] object-contain object-bottom drop-shadow-[0_-5px_15px_rgba(0,0,0,0.15)]" />
            </div>
          </section>

          <div class="retro-horizontal-divider"></div>

          <!-- SECCIÓN DE PROYECTOS -->
          <section id="proyectos" class="w-full flex flex-col items-center py-12 md:py-16">
            <div class="w-full max-w-[1200px] mx-auto px-[5%] relative z-10 flex flex-col items-center">
              
              <div class="text-center mb-10 fade-in-section">
                <p class="font-bold text-[#b53b2c] text-[16px] tracking-widest mb-1 uppercase font-sans">TRABAJOS.EXE</p>
                <h2 class="text-5xl md:text-6xl text-[#222] m-0 inline-block border-b-[2px] border-dotted border-[#a3957a] pb-2 px-12">
                  Proyectos
                </h2>
              </div>

              <!-- Controles de Filtro -->
              <div class="bg-[#d6c7b3] border-[2px] border-[#222] p-[4px] shadow-[6px_6px_0px_rgba(0,0,0,0.15)] mb-10 z-20 relative w-full md:w-auto overflow-x-auto custom-scrollbar fade-in-section" style="transition-delay: 0.1s">
                <div class="bg-[#f5eedf] border-[2px] border-[#222] px-2 py-2 flex gap-3 shadow-[inset_2px_2px_0px_#fff,inset_-2px_-2px_0px_#d1c2ac] min-w-max">
                  <button @click="filtro = 'todos'" :class="['font-[\'VT323\'] !text-[22px] !px-4 !py-0 cursor-pointer outline-none transition-all flex items-center gap-2', filtro === 'todos' ? 'bg-[#16483c] text-[#f4efe1] border-[2px] border-[#222] shadow-[inset_2px_2px_0px_rgba(255,255,255,0.2),inset_-2px_-2px_0px_rgba(0,0,0,0.4)] translate-y-[1px]' : 'bg-[#eadabd] text-[#222] border-[2px] border-[#222] shadow-[2px_2px_0px_rgba(0,0,0,0.2)] hover:bg-[#d6c7b3] active:translate-y-[1px] active:shadow-none']">
                    <span v-if="filtro === 'todos'" class="text-[14px] mt-[2px]">▶</span> Todos
                  </button>
                  <button @click="filtro = 'web'" :class="['font-[\'VT323\'] !text-[22px] !px-4 !py-0 cursor-pointer outline-none transition-all flex items-center gap-2', filtro === 'web' ? 'bg-[#16483c] text-[#f4efe1] border-[2px] border-[#222] shadow-[inset_2px_2px_0px_rgba(255,255,255,0.2),inset_-2px_-2px_0px_rgba(0,0,0,0.4)] translate-y-[1px]' : 'bg-[#eadabd] text-[#222] border-[2px] border-[#222] shadow-[2px_2px_0px_rgba(0,0,0,0.2)] hover:bg-[#d6c7b3] active:translate-y-[1px] active:shadow-none']">
                    <span v-if="filtro === 'web'" class="text-[14px] mt-[2px]">▶</span> Web
                  </button>
                  <button @click="filtro = 'software'" :class="['font-[\'VT323\'] !text-[22px] !px-4 !py-0 cursor-pointer outline-none transition-all flex items-center gap-2', filtro === 'software' ? 'bg-[#16483c] text-[#f4efe1] border-[2px] border-[#222] shadow-[inset_2px_2px_0px_rgba(255,255,255,0.2),inset_-2px_-2px_0px_rgba(0,0,0,0.4)] translate-y-[1px]' : 'bg-[#eadabd] text-[#222] border-[2px] border-[#222] shadow-[2px_2px_0px_rgba(0,0,0,0.2)] hover:bg-[#d6c7b3] active:translate-y-[1px] active:shadow-none']">
                    <span v-if="filtro === 'software'" class="text-[14px] mt-[2px]">▶</span> Software
                  </button>
                  <button @click="filtro = 'juegos'" :class="['font-[\'VT323\'] !text-[22px] !px-4 !py-0 cursor-pointer outline-none transition-all flex items-center gap-2', filtro === 'juegos' ? 'bg-[#16483c] text-[#f4efe1] border-[2px] border-[#222] shadow-[inset_2px_2px_0px_rgba(255,255,255,0.2),inset_-2px_-2px_0px_rgba(0,0,0,0.4)] translate-y-[1px]' : 'bg-[#eadabd] text-[#222] border-[2px] border-[#222] shadow-[2px_2px_0px_rgba(0,0,0,0.2)] hover:bg-[#d6c7b3] active:translate-y-[1px] active:shadow-none']">
                    <span v-if="filtro === 'juegos'" class="text-[14px] mt-[2px]">▶</span> Juegos
                  </button>
                </div>
              </div>

              <!-- Cuadrícula -->
              <div class="w-full max-w-[1050px] bg-[#d6c7b3] border-[2px] border-[#222] p-[6px] shadow-[8px_8px_0px_rgba(0,0,0,0.15)] flex flex-col relative z-10 fade-in-section" style="transition-delay: 0.2s">
                <div class="bg-[#f5eedf] border-[2px] border-[#222] p-4 md:p-8 min-h-[350px] shadow-[inset_2px_2px_0px_#fff,inset_-2px_-2px_0px_#d1c2ac] flex flex-wrap justify-center gap-6 md:gap-8 relative">
                  
                  <template v-if="proyectosFiltrados.length > 0">
                    <div v-for="proyecto in proyectosFiltrados" :key="proyecto.id" class="relative w-full md:w-[320px] max-w-[320px] bg-[#d6c7b3] border-[2px] border-[#222] p-[6px] shadow-[6px_6px_0px_rgba(0,0,0,0.15)] flex flex-col z-10 hover:-translate-y-1 hover:shadow-[8px_8px_0px_rgba(0,0,0,0.15)] transition-all">
                      
                      <div class="bg-[#16483c] border-[2px] border-[#222] text-white px-2 h-[34px] flex justify-between items-center mb-[6px] shadow-[inset_2px_2px_0px_rgba(255,255,255,0.15),inset_-2px_-2px_0px_rgba(0,0,0,0.3)] min-w-0">
                        <div class="flex items-center gap-1.5 font-['VT323'] text-[20px] tracking-wide truncate pr-2 mt-[2px] text-[#f4efe1] min-w-0">
                          <span class="text-[10px] border border-[#222] bg-[#c8b99c] text-[#222] px-1 leading-none flex items-center h-[14px] flex-shrink-0" aria-hidden="true">▒</span>
                          <span class="truncate">{{ proyecto.titulo }}</span>
                        </div>
                        <div class="flex gap-[4px] flex-shrink-0">
                          <button class="w-[16px] h-[16px] bg-[#eadabd] border-[2px] border-[#222] flex items-center justify-center shadow-[inset_1px_1px_0px_#fff,inset_-1px_-1px_0px_#a19076]"><span class="text-[#222] text-[10px] font-sans font-bold leading-none mt-[-4px]">_</span></button>
                          <button class="w-[16px] h-[16px] bg-[#eadabd] border-[2px] border-[#222] flex items-center justify-center shadow-[inset_1px_1px_0px_#fff,inset_-1px_-1px_0px_#a19076]"><span class="text-[#222] text-[10px] font-sans font-bold leading-none mt-[-2px]">☐</span></button>
                          <button class="w-[16px] h-[16px] bg-[#eadabd] border-[2px] border-[#222] flex items-center justify-center shadow-[inset_1px_1px_0px_#fff,inset_-1px_-1px_0px_#a19076]"><span class="text-[#222] text-[10px] font-sans font-bold leading-none mt-[-2px]">x</span></button>
                        </div>
                      </div>
                      
                      <div class="bg-[#f5eedf] border-[2px] border-[#222] flex-grow flex flex-col shadow-[inset_2px_2px_0px_#fff,inset_-2px_-2px_0px_#d1c2ac] p-[6px]">
                        <div class="w-full h-[150px] bg-[#d1c8b2] border-[2px] border-[#222] shadow-[inset_2px_2px_4px_rgba(0,0,0,0.25)] relative overflow-hidden flex items-center justify-center mb-3">
                          <img :src="proyecto.imagen" :alt="proyecto.titulo" class="w-full h-full object-cover" />
                          <div class="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(0,0,0,0.06)_1px,transparent_1px)] bg-[size:100%_4px]"></div>
                        </div>
                        
                        <div class="flex flex-col gap-2 flex-grow px-2 pb-2">
                          <div class="flex justify-between items-start gap-2 w-full">
                            <h3 class="font-bold text-[22px] sm:text-[24px] md:text-[26px] leading-none flex items-center gap-2 m-0 text-[#222] min-w-0 flex-1">
                              <span class="truncate block">{{ proyecto.titulo.replace('.exe', '') }}</span>
                              <span class="w-3 h-3 bg-[#4ade80] rounded-full border-[2px] border-[#222] shadow-[inset_1px_1px_rgba(255,255,255,0.7)] animate-blink flex-shrink-0" title="Online"></span>
                            </h3>
                            <span class="text-[10px] sm:text-[11px] px-2 py-[2px] border-[2px] border-[#222] bg-[#d6c7b3] shadow-[inset_1px_1px_0_#fff,inset_-1px_-1px_0_#a19076] uppercase tracking-wide text-[#222] font-bold font-sans mt-1 flex-shrink-0">
                              {{ proyecto.categoria }}
                            </span>
                          </div>
                          
                          <p class="text-[14px] leading-[1.4] text-left flex-grow text-[#444] m-0 mt-2 font-sans font-medium line-clamp-3">
                            {{ proyecto.descripcion }}
                          </p>
                          
                          <div class="flex justify-start mt-4">
                            <button @click="abrirProyecto(proyecto)" class="btn-retro-secondary !bg-[#cfc0a9] !border-[2px] !p-0 flex items-stretch w-full h-[36px] group cursor-pointer">
                              <div class="flex-grow flex items-center justify-center">
                                <span class="font-['VT323'] text-[22px] text-[#222] mt-[2px] font-bold tracking-wide">Ver proyecto</span>
                              </div>
                              <div class="w-[36px] border-l-[2px] border-[#222] flex items-center justify-center bg-[#cfc0a9] shadow-[inset_1px_0px_0px_rgba(255,255,255,0.6)] group-active:shadow-none transition-none">
                                <span class="text-[18px] text-[#222] mt-[1px] font-bold">→</span>
                              </div>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </template>
                  
                  <div v-else class="flex items-center justify-center w-full h-full text-center">
                    <p class="text-[16px] text-[#888] font-bold font-sans mt-16 mb-16 uppercase tracking-widest bg-[#eadecd] px-6 py-2 border-[2px] border-dashed border-[#a49372]">
                      Sin proyectos en esta categoría
                    </p>
                  </div>
                </div>
              </div>
              
            </div>
          </section>

          <div class="retro-horizontal-divider"></div>

          <!-- SECCIÓN DE TECNOLOGÍAS -->
          <section id="tecnologias" class="w-full flex flex-col items-center pt-12 pb-24 md:pt-16 md:pb-32">
            <div class="w-full max-w-[1200px] mx-auto px-[5%] relative z-10 flex flex-col items-center">
              <div class="text-center mb-8 fade-in-section">
                <p class="font-bold text-[#b53b2c] text-lg tracking-widest mb-1 uppercase">Stack.exe</p>
                <h2 class="text-5xl md:text-6xl text-[#222] m-0 inline-block border-b-[2px] border-dotted border-[#a3957a] pb-2 px-12">Tecnologías</h2>
              </div>
              <div class="flex flex-col lg:flex-row gap-8 justify-center items-stretch w-full max-w-[1000px] fade-in-section" style="transition-delay: 0.1s">
                <div class="hw-plastic-body flex-1 flex flex-col relative pb-[40px]">
                  <div class="disk-left-groove"></div>
                  <div class="px-3 pt-3 pb-1">
                    <div class="hw-paper-label">
                      <div class="paper-fold"></div>
                      <div class="flex items-start gap-3 relative z-10">
                        <div class="hw-icon-bay flex-shrink-0 flex items-center justify-center font-bold text-2xl font-sans" style="width: 44px; height: 44px;">
                          <span style="white-space: nowrap; line-height: 1; letter-spacing: -2px;">&lt;/&gt;</span>
                        </div>
                        <div class="flex-grow">
                          <p class="text-[#b53b2c] font-bold text-base mb-0 leading-none font-sans">01 /</p>
                          <h3 class="font-['VT323'] text-[32px] m-0 leading-none text-[#222] mt-1">Lenguajes</h3>
                          <div class="border-b-[2px] border-dotted border-[#bdae93] my-1.5 w-full"></div>
                          <p class="font-sans text-[12px] leading-snug text-[#444] font-semibold m-0">La base lógica de todo<br>con lo que trabajo.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="px-3 pb-3 flex-grow flex flex-col">
                    <div class="hw-tray flex-grow flex items-center justify-center p-3 min-h-[90px]">
                      <div class="flex flex-wrap justify-center items-center gap-3 w-full">
                        <span class="tech-key"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" class="w-5 h-5" alt="Java"/> Java</span>
                        <span class="tech-key"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg" class="w-5 h-5" alt="C#"/> C#</span>
                        <span class="tech-key"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" class="w-5 h-5" alt="Node"/> Node.js</span>
                        <span class="tech-key"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuresqldatabase/azuresqldatabase-original.svg" class="w-5 h-5" alt="SQL"/> SQL</span>
                        <span class="tech-key"><svg class="w-5 h-5 text-[#a52a2a]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg> Prolog</span>
                      </div>
                    </div>
                  </div>
                  <div class="disk-metal-slider"><div class="disk-metal-window"></div><span class="ml-auto text-[10px] font-sans font-bold text-[#444] opacity-80 mr-6">1.44 MB</span></div>
                  <div class="disk-arrow-box">↓</div>
                </div>
                <div class="hw-plastic-body flex-1 flex flex-col relative px-3 py-3">
                  <div class="hw-screw top-1.5 left-1.5"></div><div class="hw-screw top-1.5 right-1.5"></div><div class="hw-screw bottom-1.5 left-1.5"></div><div class="hw-screw bottom-1.5 right-1.5"></div>
                  <div class="hw-paper-label mb-2">
                    <div class="flex items-start gap-3 relative z-10">
                      <div class="hw-icon-bay-dark flex-shrink-0 flex items-center justify-center font-bold text-xl text-white font-['VT323']" style="width: 44px; height: 44px;">>_</div>
                      <div class="flex-grow pt-0.5 relative pr-12">
                        <p class="text-[#153e34] font-bold text-base mb-0 leading-none font-sans">02 /</p>
                        <h3 class="font-['VT323'] text-[32px] m-0 leading-none text-[#222] mt-1">Herramientas</h3>
                        <div class="absolute top-0 right-0 border-[1.5px] border-[#153e34] text-[#153e34] rounded px-1 py-0.5 text-center leading-tight"><span class="font-sans font-bold text-[6px] block">DEV MIX</span></div>
                        <div class="border-b-[2px] border-dotted border-[#bdae93] my-1.5 w-full"></div>
                        <p class="font-sans text-[12px] leading-snug text-[#444] font-semibold m-0">Aceleradores para crear software moderno y adaptable.</p>
                      </div>
                    </div>
                  </div>
                  <div class="cassette-tape-bay flex flex-col gap-1.5 mb-2 py-2 px-3">
                    <div class="w-full flex justify-center px-4">
                      <select v-model="currentSong" @change="onSongSelect" class="retro-music-select w-[80%]">
                        <option v-for="(song, idx) in cancionesFavoritas" :value="song.url" :key="idx">{{ song.titulo }}</option>
                      </select>
                    </div>
                    <div class="flex items-center justify-between w-full px-1 gap-2">
                      <div class="flex flex-col items-center justify-center text-[#6eb89f] font-bold leading-none w-8 flex-shrink-0"><span class="text-[9px] font-sans">SIDE</span><span class="text-3xl font-sans mt-[-2px]">A</span></div>
                      <div class="cassette-spool flex-shrink-0"><div class="spool-teeth" :class="{'animate-spin-slow': isPlaying}"></div></div>
                      <div class="magnetic-window flex-grow mx-1 max-w-[180px] h-[32px]"><div class="magnetic-tape-strip h-[16px]"></div><div class="flex justify-between px-2 text-[8px] font-sans text-white/40 mt-[2px]"><span>100</span><span>50</span><span>0</span></div></div>
                      <div class="cassette-spool flex-shrink-0"><div class="spool-teeth" :class="{'animate-spin-slow': isPlaying}"></div></div>
                      <div class="flex flex-col items-center justify-center text-[#6eb89f] font-bold leading-none w-10 text-center flex-shrink-0 gap-[3px]"><span class="text-[14px] font-sans tracking-tighter">{{ currentTimeStr }}</span><div class="w-[80%] border-t border-[#6eb89f]/30"></div><span class="text-[10px] font-sans tracking-tighter opacity-80">{{ currentSongDuration }}</span></div>
                    </div>
                  </div>
                  <div class="hw-tray flex-grow flex items-center justify-center p-2 min-h-[70px] mb-2">
                    <div class="flex flex-wrap justify-center items-center gap-3 w-full">
                      <template v-if="filteredTools.length > 0">
                        <span v-for="tool in filteredTools" :key="tool.name" class="tech-key"><img :src="tool.iconUrl" class="w-5 h-5" :alt="tool.name" /> {{ tool.name }}</span>
                      </template>
                      <span v-else class="font-sans text-[#888] font-bold text-sm">Selecciona una categoría</span>
                    </div>
                  </div>
                  <div class="cassette-control-tray mt-auto">
                    <button @click="togglePlay" class="play-pause-btn text-[#6eb89f] text-[20px] mr-2 ml-1 cursor-pointer outline-none transition-colors">{{ isPlaying ? '⏸' : '▶' }}</button>
                    <button @click="activeToolTab = 'Frontend'" :class="['led-btn', activeToolTab === 'Frontend' ? 'active' : '']"><div class="led-light"></div><span>Frontend</span></button>
                    <button @click="activeToolTab = 'Backend'" :class="['led-btn', activeToolTab === 'Backend' ? 'active' : '']"><div class="led-light"></div><span>Backend</span></button>
                    <button @click="activeToolTab = 'Mobile'" :class="['led-btn', activeToolTab === 'Mobile' ? 'active' : '']"><div class="led-light"></div><span>Mobile</span></button>
                  </div>
                </div>
              </div>
              
              <div class="pixel-board-container mt-12 w-full max-w-[850px] mx-auto flex flex-col relative hidden sm:flex fade-in-section" style="transition-delay: 0.2s">
                <div class="pixel-title-plank relative flex items-center justify-between py-2 px-2 md:px-4 z-20">
                  <div class="flex items-center gap-2 md:gap-4"><div class="pixel-screw"></div><div class="w-[40px] md:w-[50px] h-[40px] md:h-[50px] border-2 border-dashed border-[#a49372] rounded-sm bg-[#c9bba1]/40 flex justify-center items-center shadow-inner overflow-hidden"><span class="text-[#888] text-[10px] font-sans font-bold">IMG</span></div></div>
                  <div class="flex items-center gap-2 md:gap-5"><div class="pixel-cmd-btn shadow-inner w-[24px] h-[24px] md:w-[32px] md:h-[32px] text-[12px] md:text-[16px]"><span class="mt-[-2px]">⌘</span></div><div class="flex items-center gap-2 md:gap-3"><span class="text-[#b53b2c] font-sans font-bold text-sm md:text-lg mt-1">03 /</span><h3 class="font-['VT323'] text-[28px] sm:text-[36px] md:text-[42px] text-[#222] m-0 tracking-wide">Herramientas</h3></div></div>
                  <div class="flex items-center gap-2 md:gap-4"><div class="w-[40px] md:w-[50px] h-[40px] md:h-[50px] border-2 border-dashed border-[#a49372] rounded-sm bg-[#c9bba1]/40 flex justify-center items-center shadow-inner overflow-hidden"><span class="text-[#888] text-[10px] font-sans font-bold">IMG</span></div><div class="pixel-screw"></div></div>
                </div>
                <div class="pixel-peg-area grid grid-cols-2 md:grid-cols-4 gap-x-2 md:gap-x-6 gap-y-8 md:gap-y-12 px-2 sm:px-4 md:px-8 py-8 md:py-10 relative z-10">
                  <div v-for="tool in extraTools" :key="tool.name" class="relative flex justify-center perspective-container">
                    <div class="hanging-tool w-full max-w-[120px] md:max-w-[150px] flex flex-col items-center">
                      <div class="metal-clip relative z-20"><div class="metal-clip-hole"></div></div>
                      <div class="pixel-card flex flex-col items-center justify-center p-2 md:p-3 w-full mt-[-8px] relative z-10">
                        <div class="pixel-pin pin-left"></div><div class="pixel-pin pin-right"></div>
                        <img :src="tool.iconUrl" class="w-[40px] md:w-[52px] h-[40px] md:h-[52px] mb-2 md:mb-3 mt-1 object-contain drop-shadow-md" :alt="tool.name" />
                        <span class="font-sans text-[11px] md:text-[13px] font-bold text-[#333] text-center leading-none whitespace-nowrap truncate w-full">{{ tool.name }}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="pixel-shelf w-full flex relative z-20">
                  <div class="pixel-shelf-indent absolute left-4 md:left-8 top-1/2 transform -translate-y-1/2 w-[50px] md:w-[75px]"></div>
                  <div class="retro-post-it-wrapper"><div class="post-it-back"></div><div class="post-it-front"><span class="font-['VT323'] text-[20px] md:text-[24px] leading-none text-[#333] opacity-90 tracking-wide mt-2">Mis aliadas<br>del día<br>a día</span></div><div class="red-pushpin"></div></div>
                </div>
              </div>
            </div>
          </section>

          <div class="retro-horizontal-divider"></div>

          <!-- SECCIÓN SOBRE MÍ -->
          <section id="sobre-mi" class="w-full flex flex-col items-center py-12 md:py-16">
            <div class="w-full max-w-[1000px] mx-auto px-[5%] relative z-10 flex flex-col items-center">
              <div class="text-center mb-10 fade-in-section">
                <p class="font-bold text-[#b53b2c] text-[16px] tracking-widest mb-1 uppercase font-sans">SOBRE_MI.EXE</p>
                <h2 class="text-5xl md:text-6xl text-[#222] m-0 inline-block border-b-[2px] border-dotted border-[#a3957a] pb-2 px-12">Sobre mí</h2>
              </div>
              <div class="w-full bg-[#d6c7b3] border-[2px] border-[#222] p-[6px] shadow-[8px_8px_0px_rgba(0,0,0,0.15)] flex flex-col mb-16 relative z-10 fade-in-section" style="transition-delay: 0.1s">
                <div class="bg-[#16483c] border-[2px] border-[#222] text-white px-3 h-[38px] flex justify-between items-center mb-[6px] shadow-[inset_2px_2px_0px_rgba(255,255,255,0.15),inset_-2px_-2px_0px_rgba(0,0,0,0.3)] min-w-0">
                  <div class="flex items-center gap-2 font-['VT323'] text-[20px] sm:text-[22px] tracking-wide text-[#f4efe1] mt-[2px] min-w-0">
                    <img src="/src/views/portfolio/icons/menuInicio_sobreMi.webp" alt="Sobre mí image" class="w-4 h-4 object-contain flex-shrink-0"/>
                    <span class="truncate">Descripción.txt</span>
                  </div>
                  <div class="flex gap-[4px] flex-shrink-0">
                    <button class="w-[20px] h-[20px] bg-[#eadabd] border-[2px] border-[#222] flex items-center justify-center shadow-[inset_1px_1px_0px_#fff,inset_-1px_-1px_0px_#a19076]"><span class="text-[#222] text-[12px] font-sans font-bold leading-none mt-[-4px]">_</span></button>
                    <button class="w-[20px] h-[20px] bg-[#eadabd] border-[2px] border-[#222] flex items-center justify-center shadow-[inset_1px_1px_0px_#fff,inset_-1px_-1px_0px_#a19076]"><span class="text-[#222] text-[12px] font-sans font-bold leading-none mt-[-2px]">☐</span></button>
                    <button class="w-[20px] h-[20px] bg-[#eadabd] border-[2px] border-[#222] flex items-center justify-center shadow-[inset_1px_1px_0px_#fff,inset_-1px_-1px_0px_#a19076]"><span class="text-[#222] text-[12px] font-sans font-bold leading-none mt-[-2px]">x</span></button>
                  </div>
                </div>
                <div class="bg-[#f5eedf] border-[2px] border-[#222] flex flex-col md:flex-row p-4 sm:p-6 md:p-8 gap-8 items-center md:items-start shadow-[inset_2px_2px_0px_#fff,inset_-2px_-2px_0px_#d1c2ac] mb-[6px]">
                  <!-- Contenedor de tu imagen -->
                  <div class="w-[200px] h-[200px] md:w-[240px] md:h-[240px] flex-shrink-0 bg-[#eadecd] border-[2px] border-[#222] shadow-[inset_2px_2px_0px_#a49372] overflow-hidden rounded-sm">
                  <img src="/src/views/portfolio/icons/yomeow.png" alt="Foto de Marco" class="w-full h-full object-cover"/>
                  </div>
                  <div class="text-[#333] font-sans text-[15px] leading-[1.6] flex flex-col gap-4 max-w-[550px]">
                    <p>Soy estudiante de Ingeniería en Sistemas Computacionales en el Instituto Tecnológico de Culiacán, apasionado por el desarrollo web y con un fuerte interés en seguir creciendo y aprendiendo mas en las áreas de ciencia de datos e inteligencia artificial.</p>
                    <p>Me gusta participar en el proceso lógico de construcción de un producto: entender cómo funciona el backend, estructurar bases de datos robustas y convertir esa lógica en una experiencia interactiva funcional para el usuario.</p>
                    <p>Me considero una persona curiosa, autodidacta y responsable. Siempre mantengo la disposición para investigar nuevas herramientas, aprender tecnologías desde cero y mejorar la arquitectura del código con cada nuevo desafío.</p>
                  </div>
                </div>
                <div class="bg-[#d5ccba] border-[2px] border-[#222] px-3 h-[30px] flex items-center gap-2 shadow-[inset_2px_2px_0px_#fff,inset_-2px_-2px_0px_#a19076]"><span class="w-3 h-3 bg-[#4ade80] border border-[#222] rounded-full inline-block shadow-[inset_1px_1px_rgba(255,255,255,0.7)] animate-blink"></span><span class="font-sans font-bold text-[#444] text-xs uppercase tracking-wider mt-[1px]">LISTO</span></div>
              </div>
              
              <div class="w-full relative pl-[45px] md:pl-0 mx-auto max-w-[800px]">
                <div class="absolute left-[20px] md:left-[19px] top-4 bottom-[80px] md:bottom-[100px] w-[4px] bg-[#222] z-0"></div>
                
                <div class="relative mb-16 flex flex-col md:flex-row md:items-start gap-4 md:gap-6 z-10 fade-in-section">
                  <div class="absolute left-[-35px] md:left-[-30px] top-4 w-6 h-6 bg-[#eadecd] border-[4px] border-[#222] rounded-full shadow-[inset_2px_2px_0px_#fff,2px_2px_0px_rgba(0,0,0,0.15)] flex items-center justify-center z-20"><div class="w-[8px] h-[8px] bg-[#16483c] rounded-full"></div></div>
                  <div class="mt-2 md:mt-0 flex-shrink-0 bg-[#d6c7b3] border-[2px] border-[#222] p-[4px] shadow-[4px_4px_0px_rgba(0,0,0,0.15)] w-full md:w-[200px] relative z-10">
                    <div class="bg-[#f5eedf] border-[2px] border-[#222] px-2 py-1.5 flex items-center gap-3 shadow-[inset_2px_2px_0px_#fff,inset_-2px_-2px_0px_#d1c2ac] h-full"><span class="text-xl leading-none"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#000000"><path d="M5,22q-0.83,0-1.41-0.59T3,20V6Q3,5.18 3.59,4.59T5,4H6V2H8V4h8V2h2V4h1q0.83,0 1.41,0.59Q21,5.18 21,6V20q0,0.82-0.59,1.41T19,22H5Zm0-2H19V10H5V20ZM5,8H19V6H5V8ZM5,8V6V8Zm7,6q-0.42,0-0.71-0.29Q11,13.43 11,13t0.29-0.71T12,12t0.71,0.29T13,13t-0.29,0.71T12,14ZM7.29,13.71Q7,13.43 7,13t0.29-0.71T8,12t0.71,0.29T9,13T8.71,13.71T8,14q-0.42,0-0.71-0.29ZM16,14q-0.42,0-0.71-0.29Q15,13.43 15,13t0.29-0.71T16,12q0.43,0 0.71,0.29T17,13t-0.29,0.71T16,14Zm-4,4q-0.42,0-0.71-0.29Q11,17.43 11,17t0.29-0.71T12,16t0.71,0.29T13,17t-0.29,0.71T12,18ZM7.29,17.71Q7,17.43 7,17t0.29-0.71T8,16t0.71,0.29T9,17T8.71,17.71T8,18q-0.42,0-0.71-0.29ZM16,18q-0.42,0-0.71-0.29Q15,17.43 15,17t0.29-0.71T16,16q0.43,0 0.71,0.29T17,17t-0.29,0.71T16,18Z"/></svg></span><span class="font-['VT323'] text-[20px] leading-none text-[#222] uppercase font-bold tracking-wide mt-1">ABR 2026 - <br>20 MAY 2026</span></div>
                  </div>
                  <div class="flex-grow bg-[#d6c7b3] border-[2px] border-[#222] p-[6px] shadow-[6px_6px_0px_rgba(0,0,0,0.15)] relative z-10 w-full">
                    <div class="bg-[#f5eedf] border-[2px] border-[#222] h-full shadow-[inset_2px_2px_0px_#fff,inset_-2px_-2px_0px_#d1c2ac] relative p-4 pt-6">
                      <div class="absolute top-2 right-2 flex gap-[4px]">
                        <button class="w-[16px] h-[16px] bg-[#eadabd] border-[2px] border-[#222] flex items-center justify-center shadow-[inset_1px_1px_0px_#fff,inset_-1px_-1px_0px_#a19076]"><span class="text-[#222] text-[10px] font-sans font-bold leading-none mt-[-4px]">_</span></button>
                        <button class="w-[16px] h-[16px] bg-[#eadabd] border-[2px] border-[#222] flex items-center justify-center shadow-[inset_1px_1px_0px_#fff,inset_-1px_-1px_0px_#a19076]"><span class="text-[#222] text-[10px] font-sans font-bold leading-none mt-[-2px]">☐</span></button>
                        <button class="w-[16px] h-[16px] bg-[#eadabd] border-[2px] border-[#222] flex items-center justify-center shadow-[inset_1px_1px_0px_#fff,inset_-1px_-1px_0px_#a19076]"><span class="text-[#222] text-[10px] font-sans font-bold leading-none mt-[-2px]">x</span></button>
                      </div>
                      <p class="font-bold text-[#b53b2c] text-xs tracking-widest mb-1 uppercase font-sans">EXPERIENCIA.01.LOG</p>
                      <h3 class="font-['VT323'] text-[32px] leading-none text-[#b53b2c] m-0 mb-1">Desarrollador Full-Stack (Freelance)</h3>
                      <p class="font-sans font-bold text-[#16483c] text-[15px] mb-3 leading-none">IDNTY</p>
                      <p class="font-sans text-[14px] text-[#444] leading-relaxed m-0">Desarrollo completo de base de código y plataforma para marca de ropa. Encargado de estructurar esquemas relacionales de base de datos y realizar el despliegue final de cuentas en la nube para entregar el proyecto operativo al cliente.</p>
                    </div>
                  </div>
                </div>

                <div class="relative flex flex-col md:flex-row md:items-start gap-4 md:gap-6 z-10 fade-in-section" style="transition-delay: 0.1s">
                  <div class="absolute left-[-35px] md:left-[-30px] top-4 w-6 h-6 bg-[#eadecd] border-[4px] border-[#222] rounded-full shadow-[inset_2px_2px_0px_#fff,2px_2px_0px_rgba(0,0,0,0.15)] flex items-center justify-center z-20"><div class="w-[8px] h-[8px] bg-[#b53b2c] rounded-full"></div></div>
                  <div class="mt-2 md:mt-0 flex-shrink-0 bg-[#d6c7b3] border-[2px] border-[#222] p-[4px] shadow-[4px_4px_0px_rgba(0,0,0,0.15)] w-full md:w-[200px] relative z-10">
                    <div class="bg-[#f5eedf] border-[2px] border-[#222] px-2 py-1.5 flex items-center gap-3 shadow-[inset_2px_2px_0px_#fff,inset_-2px_-2px_0px_#d1c2ac] h-full"><span class="text-xl leading-none"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#000000"><path d="M5,22q-0.83,0-1.41-0.59T3,20V6Q3,5.18 3.59,4.59T5,4H6V2H8V4h8V2h2V4h1q0.83,0 1.41,0.59Q21,5.18 21,6V20q0,0.82-0.59,1.41T19,22H5Zm0-2H19V10H5V20ZM5,8H19V6H5V8ZM5,8V6V8Zm7,6q-0.42,0-0.71-0.29Q11,13.43 11,13t0.29-0.71T12,12t0.71,0.29T13,13t-0.29,0.71T12,14ZM7.29,13.71Q7,13.43 7,13t0.29-0.71T8,12t0.71,0.29T9,13T8.71,13.71T8,14q-0.42,0-0.71-0.29ZM16,14q-0.42,0-0.71-0.29Q15,13.43 15,13t0.29-0.71T16,12q0.43,0 0.71,0.29T17,13t-0.29,0.71T16,14Zm-4,4q-0.42,0-0.71-0.29Q11,17.43 11,17t0.29-0.71T12,16t0.71,0.29T13,17t-0.29,0.71T12,18ZM7.29,17.71Q7,17.43 7,17t0.29-0.71T8,16t0.71,0.29T9,17T8.71,17.71T8,18q-0.42,0-0.71-0.29ZM16,18q-0.42,0-0.71-0.29Q15,17.43 15,17t0.29-0.71T16,16q0.43,0 0.71,0.29T17,17t-0.29,0.71T16,18Z"/></svg></span><span class="font-['VT323'] text-[20px] leading-none text-[#222] uppercase font-bold tracking-wide mt-1">EN CURSO <br>(ACTUALIDAD)</span></div>
                  </div>
                  <div class="flex-grow bg-[#d6c7b3] border-[2px] border-[#222] p-[6px] shadow-[6px_6px_0px_rgba(0,0,0,0.15)] relative z-10 w-full">
                    <div class="bg-[#f5eedf] border-[2px] border-[#222] h-full shadow-[inset_2px_2px_0px_#fff,inset_-2px_-2px_0px_#d1c2ac] relative p-4 pt-6">
                      <div class="absolute top-2 right-2 flex gap-[4px]">
                        <button class="w-[16px] h-[16px] bg-[#eadabd] border-[2px] border-[#222] flex items-center justify-center shadow-[inset_1px_1px_0px_#fff,inset_-1px_-1px_0px_#a19076]"><span class="text-[#222] text-[10px] font-sans font-bold leading-none mt-[-4px]">_</span></button>
                        <button class="w-[16px] h-[16px] bg-[#eadabd] border-[2px] border-[#222] flex items-center justify-center shadow-[inset_1px_1px_0px_#fff,inset_-1px_-1px_0px_#a19076]"><span class="text-[#222] text-[10px] font-sans font-bold leading-none mt-[-2px]">☐</span></button>
                        <button class="w-[16px] h-[16px] bg-[#eadabd] border-[2px] border-[#222] flex items-center justify-center shadow-[inset_1px_1px_0px_#fff,inset_-1px_-1px_0px_#a19076]"><span class="text-[#222] text-[10px] font-sans font-bold leading-none mt-[-2px]">x</span></button>
                      </div>
                      <p class="font-bold text-[#16483c] text-xs tracking-widest mb-1 uppercase font-sans">FORMACION.01.LOG</p>
                      <h3 class="font-['VT323'] text-[32px] leading-none text-[#b53b2c] m-0 mb-1">Ingeniería en Sistemas Computacionales</h3>
                      <p class="font-sans font-bold text-[#16483c] text-[15px] mb-3 leading-tight">Instituto Tecnológico de Culiacán</p>
                      <p class="font-sans text-[14px] text-[#444] leading-relaxed m-0">Formación profesional enfocada en la creación de software, estructuración de bases de datos, redes, algoritmos y desarrollo de soluciones tecnológicas adaptables.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <div class="retro-horizontal-divider"></div>

          <!-- SECCIÓN DE CONTACTO -->
          <section id="contacto" class="w-full flex flex-col items-center py-12 md:py-16 pb-24">
            <div class="w-full max-w-[1200px] mx-auto px-[5%] relative z-10 flex flex-col items-center">
              <div class="text-center mb-12 fade-in-section">
                <div class="flex items-center justify-center gap-3 mb-1">
                  <img :src="imgContacto" alt="Contacto" class="w-[20px] h-[20px] object-contain" />
                  <p class="font-bold text-[#b53b2c] text-[16px] tracking-widest uppercase font-sans m-0">CONTACTO.EXE</p>
                </div>
                <h2 class="text-5xl md:text-6xl text-[#222] m-0 inline-block border-b-[2px] border-dotted border-[#a3957a] pb-2 px-12">Contacto</h2>
              </div>
              
              <div class="flex flex-col lg:flex-row gap-10 md:gap-8 justify-center items-stretch w-full max-w-[1000px]">
                
                <!-- GITHUB -->
                <div class="relative w-full max-w-[320px] mx-auto bg-[#d6c7b3] border-[2px] border-[#222] p-[6px] shadow-[8px_8px_0px_rgba(0,0,0,0.15)] flex flex-col z-10 fade-in-section" style="transition-delay: 0.1s">
                  <div class="absolute right-full top-[40px] w-[14px] h-[34px] border-[2px] border-[#222] border-r-0 bg-[#9b7eb5] shadow-[inset_2px_2px_0px_rgba(255,255,255,0.4),inset_0px_-2px_0px_rgba(0,0,0,0.2)] flex items-center justify-center rounded-l-[2px]"><div class="w-[4px] h-[4px] bg-[#444] rounded-full"></div></div>
                  <div class="bg-[#371c59] border-[2px] border-[#222] text-white px-3 h-[38px] flex justify-between items-center mb-[6px] shadow-[inset_2px_2px_0px_rgba(255,255,255,0.15),inset_-2px_-2px_0px_rgba(0,0,0,0.3)]"><span class="font-['VT323'] text-[24px] tracking-wider mt-[2px] text-[#f4efe1]">GitHub</span></div>
                  <div class="bg-[#f5eedf] border-[2px] border-[#222] flex-grow p-6 flex flex-col items-center shadow-[inset_2px_2px_0px_#fff,inset_-2px_-2px_0px_#d1c2ac]">
                    
                    <div class="w-[120px] h-[120px] mb-4 flex items-center justify-center">
                       <img :src="imgGithub" alt="GitHub" class="w-full h-full object-contain drop-shadow-md" />
                    </div>
                    <span class="font-sans text-[13px] text-[#222] font-semibold text-center mb-5 w-full truncate">github.com/MarVin717p</span>
                    <div class="w-[90%] border-t-[2px] border-dotted border-[#9b7eb5] mb-5 mx-auto"></div>
                    
                    <button @click="openExternal('https://github.com/MarVin717p')" class="bg-[#cfc0a9] text-[#222] hover:bg-[#371c59] hover:text-[#f4efe1] border-[2px] border-[#222] p-0 flex items-stretch w-[90%] max-w-[200px] mx-auto mt-auto h-[38px] group cursor-pointer transition-colors duration-300 shadow-[inset_1px_1px_0px_#fff,inset_-1px_-1px_0px_#a19076,3px_3px_0px_#a19076] active:shadow-none active:translate-y-[2px]">
                      <div class="flex-grow flex items-center justify-center"><span class="font-['VT323'] text-[22px] mt-[2px] font-bold tracking-wide">Visitar perfil</span></div>
                      <div class="w-[36px] border-l-[2px] border-[#222] flex items-center justify-center bg-[#cfc0a9] group-hover:bg-[#25103f] shadow-[inset_1px_0px_0px_rgba(255,255,255,0.6)] group-active:shadow-none transition-colors duration-300"><span class="text-[18px] mt-[1px] font-bold">→</span></div>
                    </button>
                  </div>
                </div>

                <!-- CORREO -->
                <div class="relative w-full max-w-[320px] mx-auto bg-[#d6c7b3] border-[2px] border-[#222] p-[6px] shadow-[8px_8px_0px_rgba(0,0,0,0.15)] flex flex-col z-10 fade-in-section" style="transition-delay: 0.2s">
                  <div class="absolute right-full top-[40px] w-[14px] h-[34px] border-[2px] border-[#222] border-r-0 bg-[#cc8682] shadow-[inset_2px_2px_0px_rgba(255,255,255,0.4),inset_0px_-2px_0px_rgba(0,0,0,0.2)] flex items-center justify-center rounded-l-[2px]"><div class="w-[4px] h-[4px] bg-[#444] rounded-full"></div></div>
                  <div class="bg-[#a23333] border-[2px] border-[#222] text-white px-3 h-[38px] flex justify-between items-center mb-[6px] shadow-[inset_2px_2px_0px_rgba(255,255,255,0.15),inset_-2px_-2px_0px_rgba(0,0,0,0.3)]"><span class="font-['VT323'] text-[24px] tracking-wider mt-[2px] text-[#f4efe1]">Correo</span></div>
                  <div class="bg-[#f5eedf] border-[2px] border-[#222] flex-grow p-6 flex flex-col items-center shadow-[inset_2px_2px_0px_#fff,inset_-2px_-2px_0px_#d1c2ac]">
                    
                    <div class="w-[120px] h-[120px] mb-4 flex items-center justify-center">
                       <img :src="imgCorreo" alt="Correo" class="w-full h-full object-contain drop-shadow-md" />
                    </div>
                    <span class="font-sans text-[13px] text-[#222] font-semibold text-center mb-5 w-full truncate">Háblame directamente</span>
                    <div class="w-[90%] border-t-[2px] border-dotted border-[#cc8682] mb-5 mx-auto"></div>
                    
                    <button @click="openExternal('mailto:marcovinicio180604@gmail.com')" class="bg-[#cfc0a9] text-[#222] hover:bg-[#a23333] hover:text-[#f4efe1] border-[2px] border-[#222] p-0 flex items-stretch w-[90%] max-w-[200px] mx-auto mt-auto h-[38px] group cursor-pointer transition-colors duration-300 shadow-[inset_1px_1px_0px_#fff,inset_-1px_-1px_0px_#a19076,3px_3px_0px_#a19076] active:shadow-none active:translate-y-[2px]">
                      <div class="flex-grow flex items-center justify-center"><span class="font-['VT323'] text-[22px] mt-[2px] font-bold tracking-wide">Enviar correo</span></div>
                      <div class="w-[36px] border-l-[2px] border-[#222] flex items-center justify-center bg-[#cfc0a9] group-hover:bg-[#732020] shadow-[inset_1px_0px_0px_rgba(255,255,255,0.6)] group-active:shadow-none transition-colors duration-300"><span class="text-[18px] mt-[1px] font-bold">→</span></div>
                    </button>
                  </div>
                </div>

                <!-- LINKEDIN -->
                <div class="relative w-full max-w-[320px] mx-auto bg-[#d6c7b3] border-[2px] border-[#222] p-[6px] shadow-[8px_8px_0px_rgba(0,0,0,0.15)] flex flex-col z-10 fade-in-section" style="transition-delay: 0.3s">
                  <div class="absolute right-full top-[40px] w-[14px] h-[34px] border-[2px] border-[#222] border-r-0 bg-[#87aac2] shadow-[inset_2px_2px_0px_rgba(255,255,255,0.4),inset_0px_-2px_0px_rgba(0,0,0,0.2)] flex items-center justify-center rounded-l-[2px]"><div class="w-[4px] h-[4px] bg-[#444] rounded-full"></div></div>
                  <div class="bg-[#1c5f8f] border-[2px] border-[#222] text-white px-3 h-[38px] flex justify-between items-center mb-[6px] shadow-[inset_2px_2px_0px_rgba(255,255,255,0.15),inset_-2px_-2px_0px_rgba(0,0,0,0.3)]"><span class="font-['VT323'] text-[24px] tracking-wider mt-[2px] text-[#f4efe1]">LinkedIn</span></div>
                  <div class="bg-[#f5eedf] border-[2px] border-[#222] flex-grow p-6 flex flex-col items-center shadow-[inset_2px_2px_0px_#fff,inset_-2px_-2px_0px_#d1c2ac]">
                    
                    <div class="w-[120px] h-[120px] mb-4 flex items-center justify-center">
                       <img :src="imgLinkedin" alt="LinkedIn" class="w-full h-full object-contain drop-shadow-md" />
                    </div>
                    <span class="font-sans text-[13px] text-[#222] font-semibold text-center mb-5 w-full truncate">Conectemos profesionalmente</span>
                    <div class="w-[90%] border-t-[2px] border-dotted border-[#87aac2] mb-5 mx-auto"></div>
                    
                    <button @click="openExternal('https://www.linkedin.com/in/marco-gonzalez-746b1b340/')" class="bg-[#cfc0a9] text-[#222] hover:bg-[#1c5f8f] hover:text-[#f4efe1] border-[2px] border-[#222] p-0 flex items-stretch w-[90%] max-w-[200px] mx-auto mt-auto h-[38px] group cursor-pointer transition-colors duration-300 shadow-[inset_1px_1px_0px_#fff,inset_-1px_-1px_0px_#a19076,3px_3px_0px_#a19076] active:shadow-none active:translate-y-[2px]">
                      <div class="flex-grow flex items-center justify-center"><span class="font-['VT323'] text-[22px] mt-[2px] font-bold tracking-wide">Ver perfil</span></div>
                      <div class="w-[36px] border-l-[2px] border-[#222] flex items-center justify-center bg-[#cfc0a9] group-hover:bg-[#114266] shadow-[inset_1px_0px_0px_rgba(255,255,255,0.6)] group-active:shadow-none transition-colors duration-300"><span class="text-[18px] mt-[1px] font-bold">→</span></div>
                    </button>
                  </div>
                </div>

              </div>
            </div>
          </section>

        </div>

        <!-- =======================================================
             VISTA DE DETALLE DEL PROYECTO (A PANTALLA COMPLETA CON TIMELINE)
             ======================================================= -->
        <div v-else class="w-full flex-grow relative flex flex-col px-[5%] py-12 md:py-16 bg-[#eadecd] z-20">
          <div class="w-full relative pl-[45px] md:pl-0 mx-auto max-w-[900px] mb-8">
            
            <!-- Línea vertical del timeline (Ajustada para móvil) -->
            <div class="absolute left-[20px] md:left-[19px] top-4 bottom-[100px] w-[4px] bg-[#222] z-0"></div>
            
            <!-- 01. GALERÍA REDISEÑADA CON MINIATURAS, FONDO NEGRO Y CLICK EN IMAGEN -->
            <div class="relative mb-16 flex flex-col md:flex-row md:items-start gap-4 md:gap-6 z-10 fade-in-section">
              <div class="absolute left-[-35px] md:left-[-30px] top-4 w-6 h-6 bg-[#eadecd] border-[4px] border-[#222] rounded-full shadow-[inset_2px_2px_0px_#fff,2px_2px_0px_rgba(0,0,0,0.15)] flex items-center justify-center z-20">
                <div class="w-[8px] h-[8px] bg-[#16483c] rounded-full"></div>
              </div>
              <div class="mt-2 md:mt-0 flex-shrink-0 bg-[#d6c7b3] border-[2px] border-[#222] p-[4px] shadow-[4px_4px_0px_rgba(0,0,0,0.15)] w-full md:w-[100px] relative z-10">
                <div class="bg-[#f5eedf] border-[2px] border-[#222] py-2 flex items-center justify-center shadow-[inset_2px_2px_0px_#fff,inset_-2px_-2px_0px_#d1c2ac] h-full font-bold text-3xl text-[#b53b2c] font-sans">
                  01
                </div>
              </div>
              <div class="flex-grow bg-[#eadecd] w-full min-w-0">
                <p class="font-bold text-[#b53b2c] text-[12px] tracking-widest mb-0 uppercase font-sans">VISOR_DE_IMÁGENES.EXE</p>
                <h2 class="text-4xl md:text-5xl text-[#222] m-0 mb-4">Galería del proyecto</h2>
                
                <div class="w-full bg-[#d6c7b3] border-[2px] border-[#222] p-[6px] shadow-[8px_8px_0px_rgba(0,0,0,0.15)] flex flex-col relative z-10">
                  <div class="bg-[#16483c] border-[2px] border-[#222] text-white px-2 sm:px-3 h-[38px] flex justify-between items-center mb-[6px] shadow-[inset_2px_2px_0px_rgba(255,255,255,0.15),inset_-2px_-2px_0px_rgba(0,0,0,0.3)] min-w-0">
                    <div class="flex items-center gap-2 font-['VT323'] text-[20px] sm:text-[22px] tracking-wide text-[#f4efe1] mt-[2px] min-w-0">
                      <img src="/src/views/portfolio/icons/Windowsfolder.webp" alt="Visor de Fotos" class="w-5 h-5 object-contain flex-shrink-0"/>
                      <span class="truncate">Visor_Fotos.exe</span>
                    </div>
                    <div class="flex gap-[4px] flex-shrink-0">
                      <button class="w-[16px] sm:w-[20px] h-[16px] sm:h-[20px] bg-[#eadabd] border-[2px] border-[#222] flex items-center justify-center shadow-[inset_1px_1px_0px_#fff,inset_-1px_-1px_0px_#a19076] active:shadow-none outline-none cursor-pointer"><span class="text-[#222] text-[10px] sm:text-[12px] font-sans font-bold leading-none mt-[-4px]">_</span></button>
                      <button class="w-[16px] sm:w-[20px] h-[16px] sm:h-[20px] bg-[#eadabd] border-[2px] border-[#222] flex items-center justify-center shadow-[inset_1px_1px_0px_#fff,inset_-1px_-1px_0px_#a19076] active:shadow-none outline-none cursor-pointer"><span class="text-[#222] text-[10px] sm:text-[12px] font-sans font-bold leading-none mt-[-2px]">☐</span></button>
                      <button class="w-[16px] sm:w-[20px] h-[16px] sm:h-[20px] bg-[#eadabd] border-[2px] border-[#222] flex items-center justify-center shadow-[inset_1px_1px_0px_#fff,inset_-1px_-1px_0px_#a19076] active:shadow-none outline-none cursor-pointer"><span class="text-[#222] text-[10px] sm:text-[12px] font-sans font-bold leading-none mt-[-2px]">x</span></button>
                    </div>
                  </div>

                  <!-- Menú clásico -->
                  <div class="bg-[#eadabd] flex gap-3 px-2 py-1 text-[11px] sm:text-[13px] font-sans text-[#222] border-b-[2px] border-[#bcae96] mb-[6px] overflow-x-auto custom-scrollbar whitespace-nowrap">
                     <span class="cursor-pointer hover:bg-[#16483c] hover:text-white px-1">Archivo</span>
                     <span class="cursor-pointer hover:bg-[#16483c] hover:text-white px-1">Edición</span>
                     <span class="cursor-pointer hover:bg-[#16483c] hover:text-white px-1">Ver</span>
                     <span class="cursor-pointer hover:bg-[#16483c] hover:text-white px-1">Ayuda</span>
                  </div>

                  <div class="bg-[#f5eedf] border-[2px] border-[#222] flex flex-col p-2 sm:p-4 shadow-[inset_2px_2px_0px_#fff,inset_-2px_-2px_0px_#d1c2ac]">
                    <div class="w-full bg-[#1b433a] border-[3px] border-[#222] p-2 shadow-[6px_6px_0px_rgba(0,0,0,0.2)] flex flex-col gap-2">
                      <div class="flex justify-between items-center text-[#f4efe1] font-sans font-bold text-[10px] px-1 min-w-0">
                        <span class="truncate pr-2 sm:pr-4 flex items-center gap-1 min-w-0">
                          <span class="bg-[#c8b99c] text-[#222] px-[2px] border border-[#222] text-[8px] flex items-center h-[12px] mt-[-1px] flex-shrink-0">▒</span> 
                          <span class="truncate">0{{ currentImageIndex + 1 }}_{{ selectedProject.galeria[currentImageIndex]?.tipo === 'video' ? 'VIDEO.MP4' : 'IMAGEN.WEBP' }}</span>
                        </span>
                        <div class="flex items-center gap-2 sm:gap-3 flex-shrink-0">
                          <span>0{{ currentImageIndex + 1 }} / 0{{ selectedProject.galeria.length }}</span>
                          <div class="flex gap-1">
                            <button @click="prevImage" class="bg-[#eadabd] border-[2px] border-[#222] text-[#222] w-[20px] h-[20px] flex items-center justify-center font-bold shadow-[1px_1px_0px_rgba(0,0,0,0.5)] active:translate-y-[1px] active:shadow-none cursor-pointer"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" height="48px" width="48px" fill="#000000"><path d="M32.75,44l-20-20l20-20l2.8,2.85L18.4,24L35.55,41.15L32.75,44Z"/></svg></button>
                            <button @click="nextImage" class="bg-[#eadabd] border-[2px] border-[#222] text-[#222] w-[20px] h-[20px] flex items-center justify-center font-bold shadow-[1px_1px_0px_rgba(0,0,0,0.5)] active:translate-y-[1px] active:shadow-none cursor-pointer"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" height="48px" width="48px" fill="#000000"><path d="M15.2,43.9l-2.8-2.85L29.55,23.9L12.4,6.75L15.2,3.9l20,20l-20,20Z"/></svg></button>
                          </div>
                        </div>
                      </div>
                      
                      <!-- Área de la imagen fondo NEGRO puro y clickeable en cualquier parte -->
                      <div @click="openGalleryModal" class="bg-black border-[2px] border-[#222] h-[250px] sm:h-[300px] md:h-[450px] flex justify-center items-center overflow-hidden relative shadow-[inset_4px_4px_10px_rgba(0,0,0,0.6)] cursor-pointer group">
                        <iframe v-if="selectedProject.galeria[currentImageIndex]?.tipo === 'youtube'" :src="selectedProject.galeria[currentImageIndex].url" :title="selectedProject.galeria[currentImageIndex].caption" class="h-full w-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                        <video v-else-if="selectedProject.galeria[currentImageIndex]?.tipo === 'video'" :src="selectedProject.galeria[currentImageIndex].url" controls class="h-full w-full object-contain p-2" @click.stop></video>
                        <img v-else :src="selectedProject.galeria[currentImageIndex]?.url || selectedProject.imagen" class="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-105" />
                        <button class="absolute bottom-3 right-3 bg-[#eadabd] border-[2px] border-[#222] text-[#222] px-2 sm:px-3 py-1 font-sans text-[10px] sm:text-[12px] font-bold shadow-[2px_2px_0px_rgba(0,0,0,0.3)] flex items-center gap-1 transition-transform group-hover:scale-110 pointer-events-none">
                          <span class="text-[14px] mt-[-2px]">⌕</span> Ampliar
                        </button>
                      </div>

                      <div class="bg-[#eadabd] border-[2px] border-[#222] p-2 font-mono text-[11px] sm:text-[12px] md:text-sm text-[#222] shadow-[inset_1px_1px_0px_#fff]">
                        {{ selectedProject.galeria[currentImageIndex]?.caption || 'Vista principal del proyecto' }}
                      </div>

                      <div class="bg-[#d5c7ab] border-[2px] border-[#222] p-2 flex gap-2 overflow-x-auto custom-scrollbar shadow-[inset_1px_1px_3px_rgba(0,0,0,0.1)] pb-3">
                        <button v-for="(img, idx) in selectedProject.galeria" :key="idx" 
                                @click="selectImage(idx)" 
                                :class="['flex flex-col items-center border-[2px] p-1 flex-shrink-0 transition-colors cursor-pointer min-w-[60px] sm:min-w-[70px] md:min-w-[90px]', currentImageIndex === idx ? 'bg-[#98bca8] border-[#16483c]' : 'bg-[#f4efe1] border-[#222] hover:bg-[#eae1c8]']">
                          <div class="w-full h-[35px] sm:h-[40px] md:h-[50px] bg-white border border-[#222] flex justify-center items-center overflow-hidden mb-1">
                            <video v-if="img.tipo === 'video'" :src="img.url" class="max-w-full max-h-full object-cover"></video>
                            <img v-else :src="img.thumbnail || img.url" class="max-w-full max-h-full object-cover" />
                          </div>
                          <span :class="['font-sans font-bold text-[10px]', currentImageIndex === idx ? 'text-[#16483c]' : 'text-[#444]']">0{{ idx + 1 }}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- 02. STACK TECNOLÓGICO CON THEME CMD -->
            <div class="relative mb-16 flex flex-col md:flex-row md:items-start gap-4 md:gap-6 z-10 fade-in-section" style="transition-delay: 0.1s">
              <div class="absolute left-[-35px] md:left-[-30px] top-4 w-6 h-6 bg-[#eadecd] border-[4px] border-[#222] rounded-full shadow-[inset_2px_2px_0px_#fff,2px_2px_0px_rgba(0,0,0,0.15)] flex items-center justify-center z-20">
                <div class="w-[8px] h-[8px] bg-[#16483c] rounded-full"></div>
              </div>
              <div class="mt-2 md:mt-0 flex-shrink-0 bg-[#d6c7b3] border-[2px] border-[#222] p-[4px] shadow-[4px_4px_0px_rgba(0,0,0,0.15)] w-full md:w-[100px] relative z-10">
                <div class="bg-[#f5eedf] border-[2px] border-[#222] py-2 flex items-center justify-center shadow-[inset_2px_2px_0px_#fff,inset_-2px_-2px_0px_#d1c2ac] h-full text-center font-bold text-3xl text-[#b53b2c] font-sans">
                  02
                </div>
              </div>
              <div class="flex-grow bg-[#eadecd] w-full min-w-0">
                <p class="font-bold text-[#b53b2c] text-[12px] tracking-widest mb-0 uppercase font-sans">CMD.EXE</p>
                <h2 class="text-4xl md:text-5xl text-[#222] m-0 mb-4">Tecnologías usadas</h2>
                
                <div class="w-full bg-[#d6c7b3] border-[2px] border-[#222] p-[6px] shadow-[8px_8px_0px_rgba(0,0,0,0.15)] flex flex-col relative z-10">
                  <div class="bg-[#16483c] border-[2px] border-[#222] text-white px-2 sm:px-3 h-[38px] flex justify-between items-center mb-[6px] shadow-[inset_2px_2px_0px_rgba(255,255,255,0.15),inset_-2px_-2px_0px_rgba(0,0,0,0.3)] min-w-0">
                    <div class="flex items-center gap-2 font-mono text-[12px] sm:text-[14px] tracking-wide text-[#f4efe1] mt-[2px] min-w-0 w-full pr-2">
                      <span class="bg-[#eadecd] text-[#222] border border-[#222] text-[10px] px-1 h-[14px] flex items-center leading-none mt-[-2px] flex-shrink-0">Disco</span>
                      <span class="truncate">C:\WINDOWS\system32\cmd.exe</span>
                    </div>
                    <div class="flex gap-[4px] flex-shrink-0">
                      <button class="w-[16px] sm:w-[20px] h-[16px] sm:h-[20px] bg-[#eadabd] border-[2px] border-[#222] flex items-center justify-center shadow-[inset_1px_1px_0px_#fff,inset_-1px_-1px_0px_#a19076] active:shadow-none outline-none cursor-pointer"><span class="text-[#222] text-[10px] sm:text-[12px] font-sans font-bold leading-none mt-[-4px]">_</span></button>
                      <button class="w-[16px] sm:w-[20px] h-[16px] sm:h-[20px] bg-[#eadabd] border-[2px] border-[#222] flex items-center justify-center shadow-[inset_1px_1px_0px_#fff,inset_-1px_-1px_0px_#a19076] active:shadow-none outline-none cursor-pointer"><span class="text-[#222] text-[10px] sm:text-[12px] font-sans font-bold leading-none mt-[-2px]">☐</span></button>
                      <button class="w-[16px] sm:w-[20px] h-[16px] sm:h-[20px] bg-[#eadabd] border-[2px] border-[#222] flex items-center justify-center shadow-[inset_1px_1px_0px_#fff,inset_-1px_-1px_0px_#a19076] active:shadow-none outline-none cursor-pointer"><span class="text-[#222] text-[10px] sm:text-[12px] font-sans font-bold leading-none mt-[-2px]">x</span></button>
                    </div>
                  </div>
                  <div class="bg-[#0c0c0c] border-[2px] border-[#222] flex flex-col p-4 md:p-6 shadow-[inset_4px_4px_10px_rgba(0,0,0,0.8)] min-h-[200px]">
                    <p class="font-mono text-[#aaa] text-[13px] md:text-[16px] m-0 mb-4 whitespace-pre-wrap break-words">
                      Microsoft Windows [Versión 10.0.19045.3324]<br>
                      (c) Microsoft Corporation. Todos los derechos reservados.<br><br>
                      C:\Proyectos\{{ selectedProject.titulo.replace('.exe', '') }}> analyze --stack
                    </p>
                    <div class="flex flex-col gap-2 mb-4">
                      <span v-for="tech in selectedProject.stack" :key="tech" class="font-mono text-[#4ade80] text-[13px] md:text-[16px]">
                        [ OK ] Carga del módulo: {{ tech }} completada.
                      </span>
                    </div>
                    <p class="font-mono text-[#aaa] text-[13px] md:text-[16px] m-0 mt-auto whitespace-pre-wrap break-words">
                      C:\Proyectos\{{ selectedProject.titulo.replace('.exe', '') }}> <span class="animate-blink font-bold">_</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- 03. INFO DEL PROYECTO CON THEME BLOC DE NOTAS -->
            <div class="relative mb-16 flex flex-col md:flex-row md:items-start gap-4 md:gap-6 z-10 fade-in-section" style="transition-delay: 0.2s">
              <div class="absolute left-[-35px] md:left-[-30px] top-4 w-6 h-6 bg-[#eadecd] border-[4px] border-[#222] rounded-full shadow-[inset_2px_2px_0px_#fff,2px_2px_0px_rgba(0,0,0,0.15)] flex items-center justify-center z-20">
                <div class="w-[8px] h-[8px] bg-[#16483c] rounded-full"></div>
              </div>
              <div class="mt-2 md:mt-0 flex-shrink-0 bg-[#d6c7b3] border-[2px] border-[#222] p-[4px] shadow-[4px_4px_0px_rgba(0,0,0,0.15)] w-full md:w-[100px] relative z-10">
                <div class="bg-[#f5eedf] border-[2px] border-[#222] py-2 flex items-center justify-center shadow-[inset_2px_2px_0px_#fff,inset_-2px_-2px_0px_#d1c2ac] h-full text-center font-bold text-3xl text-[#b53b2c] font-sans">
                  03
                </div>
              </div>
              <div class="flex-grow bg-[#eadecd] w-full min-w-0">
                <p class="font-bold text-[#b53b2c] text-[12px] tracking-widest mb-0 uppercase font-sans">NOTEPAD.EXE</p>
                <h2 class="text-4xl md:text-5xl text-[#222] m-0 mb-4">Información</h2>
                
                <div class="w-full bg-[#d6c7b3] border-[2px] border-[#222] p-[6px] shadow-[8px_8px_0px_rgba(0,0,0,0.15)] flex flex-col relative z-10">
                  <div class="bg-[#000080] border-[2px] border-[#222] text-white px-2 sm:px-3 h-[38px] flex justify-between items-center mb-[1px] shadow-[inset_2px_2px_0px_rgba(255,255,255,0.15),inset_-2px_-2px_0px_rgba(0,0,0,0.3)] min-w-0">
                    <div class="flex items-center gap-2 font-sans text-[12px] sm:text-[14px] font-bold tracking-wide mt-[2px] min-w-0 w-full pr-2">
                      <span class="bg-white text-[#000080] border border-[#222] text-[10px] px-1 h-[14px] flex items-center leading-none mt-[-2px] flex-shrink-0">📝</span>
                      <span class="truncate">LÉAME.TXT - Bloc de notas</span>
                    </div>
                    <div class="flex gap-[4px] flex-shrink-0">
                      <button class="w-[16px] sm:w-[20px] h-[16px] sm:h-[20px] bg-[#eadabd] border-[2px] border-[#222] flex items-center justify-center shadow-[inset_1px_1px_0px_#fff,inset_-1px_-1px_0px_#a19076] active:shadow-none outline-none cursor-pointer"><span class="text-[#222] text-[10px] sm:text-[12px] font-sans font-bold leading-none mt-[-4px]">_</span></button>
                      <button class="w-[16px] sm:w-[20px] h-[16px] sm:h-[20px] bg-[#eadabd] border-[2px] border-[#222] flex items-center justify-center shadow-[inset_1px_1px_0px_#fff,inset_-1px_-1px_0px_#a19076] active:shadow-none outline-none cursor-pointer"><span class="text-[#222] text-[10px] sm:text-[12px] font-sans font-bold leading-none mt-[-2px]">☐</span></button>
                      <button class="w-[16px] sm:w-[20px] h-[16px] sm:h-[20px] bg-[#eadabd] border-[2px] border-[#222] flex items-center justify-center shadow-[inset_1px_1px_0px_#fff,inset_-1px_-1px_0px_#a19076] active:shadow-none outline-none cursor-pointer"><span class="text-[#222] text-[10px] sm:text-[12px] font-sans font-bold leading-none mt-[-2px]">x</span></button>
                    </div>
                  </div>
                  
                  <div class="bg-[#eadabd] flex gap-3 px-2 py-1 text-[11px] sm:text-[13px] font-sans text-[#222] border-b-[2px] border-[#bcae96] mb-[6px] overflow-x-auto custom-scrollbar whitespace-nowrap pb-2">
                     <span class="cursor-pointer hover:bg-[#000080] hover:text-white px-1">Archivo</span>
                     <span class="cursor-pointer hover:bg-[#000080] hover:text-white px-1">Edición</span>
                     <span class="cursor-pointer hover:bg-[#000080] hover:text-white px-1">Formato</span>
                     <span class="cursor-pointer hover:bg-[#000080] hover:text-white px-1">Ver</span>
                     <span class="cursor-pointer hover:bg-[#000080] hover:text-white px-1">Ayuda</span>
                  </div>

                  <div class="bg-[#fff] border-[2px] border-[#777] border-r-white border-b-white flex flex-col p-4 md:p-6 shadow-[inset_1px_1px_2px_rgba(0,0,0,0.1)] min-h-[200px]">
                    <p class="font-mono text-[#000] text-[14px] md:text-[18px] leading-[1.6] m-0 whitespace-pre-wrap break-words">
                      {{ selectedProject.infoExtra }}<span class="animate-blink font-bold ml-[1px]">|</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- 04. CARACTERÍSTICAS CON THEME PROPIEDADES (Último item sin margen inferior) -->
            <div class="relative flex flex-col md:flex-row md:items-start gap-4 md:gap-6 z-10 fade-in-section" style="transition-delay: 0.3s">
              <div class="absolute left-[-35px] md:left-[-30px] top-4 w-6 h-6 bg-[#eadecd] border-[4px] border-[#222] rounded-full shadow-[inset_2px_2px_0px_#fff,2px_2px_0px_rgba(0,0,0,0.15)] flex items-center justify-center z-20">
                <div class="w-[8px] h-[8px] bg-[#16483c] rounded-full"></div>
              </div>
              <div class="mt-2 md:mt-0 flex-shrink-0 bg-[#d6c7b3] border-[2px] border-[#222] p-[4px] shadow-[4px_4px_0px_rgba(0,0,0,0.15)] w-full md:w-[100px] relative z-10">
                <div class="bg-[#f5eedf] border-[2px] border-[#222] py-2 flex items-center justify-center shadow-[inset_2px_2px_0px_#fff,inset_-2px_-2px_0px_#d1c2ac] h-full text-center font-bold text-3xl text-[#b53b2c] font-sans">
                  04
                </div>
              </div>
              <div class="flex-grow bg-[#eadecd] w-full min-w-0">
                <p class="font-bold text-[#b53b2c] text-[12px] tracking-widest mb-0 uppercase font-sans">SYSDM.CPL</p>
                <h2 class="text-4xl md:text-5xl text-[#222] m-0 mb-4">Características</h2>
                
                <div class="w-full bg-[#d6c7b3] border-[2px] border-[#222] p-[6px] shadow-[8px_8px_0px_rgba(0,0,0,0.15)] flex flex-col relative z-10">
                  <div class="bg-[#16483c] border-[2px] border-[#222] text-white px-2 sm:px-3 h-[38px] flex justify-between items-center mb-[6px] shadow-[inset_2px_2px_0px_rgba(255,255,255,0.15),inset_-2px_-2px_0px_rgba(0,0,0,0.3)] min-w-0">
                    <div class="flex items-center gap-2 font-sans font-bold text-[12px] sm:text-[14px] tracking-wide text-[#f4efe1] mt-[2px] min-w-0 w-full pr-2">
                      <span class="truncate">Propiedades de SPECS.CFG</span>
                    </div>
                    <div class="flex gap-[4px] flex-shrink-0">
                      <button class="w-[16px] sm:w-[20px] h-[16px] sm:h-[20px] bg-[#eadabd] border-[2px] border-[#222] flex items-center justify-center shadow-[inset_1px_1px_0px_#fff,inset_-1px_-1px_0px_#a19076] active:shadow-none outline-none cursor-pointer"><span class="text-[#222] text-[10px] sm:text-[12px] font-sans font-bold leading-none mt-[-2px]">?</span></button>
                      <button class="w-[16px] sm:w-[20px] h-[16px] sm:h-[20px] bg-[#eadabd] border-[2px] border-[#222] flex items-center justify-center shadow-[inset_1px_1px_0px_#fff,inset_-1px_-1px_0px_#a19076] active:shadow-none outline-none cursor-pointer"><span class="text-[#222] text-[10px] sm:text-[12px] font-sans font-bold leading-none mt-[-2px]">x</span></button>
                    </div>
                  </div>

                  <div class="flex px-2 relative top-[2px] overflow-x-auto custom-scrollbar pb-1">
                     <div class="bg-[#f5eedf] border-[2px] border-[#222] border-b-0 px-3 sm:px-4 py-1 font-sans font-bold text-[11px] sm:text-[13px] z-10 whitespace-nowrap">General</div>
                     <div class="bg-[#eadabd] border-[2px] border-[#222] border-b-0 px-3 sm:px-4 py-1 font-sans text-[11px] sm:text-[13px] border-l-0 mt-[2px] text-[#555] cursor-pointer whitespace-nowrap">Hardware</div>
                     <div class="bg-[#eadabd] border-[2px] border-[#222] border-b-0 px-3 sm:px-4 py-1 font-sans text-[11px] sm:text-[13px] border-l-0 mt-[2px] text-[#555] cursor-pointer whitespace-nowrap">Avanzado</div>
                  </div>

                  <div class="bg-[#f5eedf] border-[2px] border-[#222] p-3 sm:p-4 md:p-6 shadow-[inset_2px_2px_0px_#fff,inset_-2px_-2px_0px_#d1c2ac]">
                    <div class="flex items-center gap-4 mb-4 border-b border-[#a3957a] pb-4">
                      <img :src="imgMenuProyectos" class="w-[32px] h-[32px] object-contain flex-shrink-0" />
                      <div class="min-w-0">
                        <p class="font-sans font-bold text-[#222] text-[14px] sm:text-[15px] m-0 truncate">{{ selectedProject.titulo }}</p>
                        <p class="font-sans text-[#555] text-[12px] sm:text-[13px] m-0 truncate">Tipo: Proyecto {{ selectedProject.categoria.toUpperCase() }}</p>
                      </div>
                    </div>
                    <p class="font-sans text-[#222] text-[13px] sm:text-[14px] font-bold mb-2">Especificaciones instaladas:</p>
                    <div class="bg-white border-[2px] border-[#888] border-t-[#333] border-l-[#333] p-3 md:p-4 min-h-[150px]">
                      <ul class="list-none p-0 m-0 flex flex-col gap-3">
                        <li v-for="(caract, index) in selectedProject.caracteristicas" :key="index" class="flex items-start gap-3 font-sans text-[#222] text-[13px] sm:text-[14px]">
                          <span class="text-[#16483c] font-bold border border-[#222] bg-[#f5eedf] w-[16px] h-[16px] flex flex-shrink-0 items-center justify-center text-[12px] mt-[1px] shadow-[inset_1px_1px_0_#fff]">✓</span> 
                          <span>{{ caract }}</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>

          <!-- BOTONES FINALES DE LA VISTA (Fuera del flujo de la línea de tiempo) -->
          <div class="w-full max-w-[900px] mx-auto pl-8 md:pl-0 flex flex-col sm:flex-row gap-4 pt-8 border-t-2 border-dashed border-[#a3957a] fade-in-section">
            <button v-if="selectedProject.paginaUrl || selectedProject.repoUrl" @click="openExternal(selectedProject.paginaUrl || selectedProject.repoUrl)" class="btn-retro-primary font-['VT323'] !text-[24px] !px-8 !py-1.5 flex items-center justify-center gap-2 cursor-pointer outline-none w-full sm:w-auto">
              <span class="text-[18px] font-sans font-bold"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#000000"><path d="M6,17L1,12L6,7L7.4,8.4L3.83,12L7.4,15.6L6,17Zm4.45,3.3l-1.9-0.6l5-16l1.9,0.6l-5,16ZM18,17l-1.4-1.4L20.18,12L16.6,8.4L18,7l5,5l-5,5Z"/></svg></span>
              {{ selectedProject.paginaUrl ? 'Ver página web' : 'Ver repositorio' }}
            </button>
            <button @click="cerrarProyecto" class="btn-retro-secondary font-['VT323'] !text-[24px] !px-8 !py-1.5 flex items-center justify-center gap-2 cursor-pointer outline-none w-full sm:w-auto">
              <span class="text-[16px]"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#000000"><path d="M7,19V17h7.1q1.57,0 2.74-1T18,13.5T16.84,11T14.1,10H7.8l2.6,2.6L9,14L4,9L9,4l1.4,1.4L7.8,8h6.3q2.43,0 4.16,1.57T20,13.5t-1.74,3.93Q16.53,19 14.1,19H7Z"/></svg></span> Volver a proyectos
            </button>
          </div>
          
        </div>

      </div>
    </main>

    <!-- ==========================================
         BARRA DE TAREAS Y MENÚ DE INICIO
    =========================================== -->
    <div :class="[(isInicioVisible && !selectedProject) ? 'translate-y-full' : 'translate-y-0', 'fixed bottom-0 left-0 w-full h-[40px] bg-[#16483c]/85 backdrop-blur-md border-t-[2px] border-[#4ade80]/40 z-[3000] flex items-center justify-between font-sans shadow-[0px_-2px_10px_rgba(0,0,0,0.3)] transition-transform duration-300 ease-in-out']">
        
        <div class="flex items-center h-full pl-1 py-1 gap-2 flex-grow overflow-hidden">
            <button @click="toggleStartMenu" :class="['h-full border-[2px] border-[#4ade80]/50 rounded-r-lg px-2 sm:px-4 flex items-center gap-1 sm:gap-2 text-white font-bold italic shadow-[inset_1px_1px_2px_rgba(255,255,255,0.4)] flex-shrink-0 transition-colors cursor-pointer', isStartMenuOpen ? 'bg-gradient-to-b from-[#0f332a] to-[#081a15]' : 'bg-gradient-to-b from-[#257561] to-[#16483c] hover:from-[#329e84]']">
                <span class="text-[20px] leading-none mb-[2px]">❖</span>
                <span class="text-[14px] sm:text-[16px] mt-[1px] pr-1">INICIO</span>
            </button>
            
            <div class="flex items-center gap-1 h-full overflow-x-auto custom-scrollbar">
                <!-- Pestaña del Proyecto Abierto en la barra de tareas -->
                <button v-if="selectedProject" @click="window.scrollTo({ top: 0, behavior: 'smooth' })" class="h-full px-2 sm:px-3 flex items-center gap-1 sm:gap-2 text-white text-[12px] sm:text-[13px] rounded-sm min-w-[80px] sm:min-w-[120px] max-w-[150px] truncate border flex-shrink-0 transition-all cursor-pointer bg-[#0f332a] border-[#081a15] shadow-[inset_1px_1px_4px_rgba(0,0,0,0.5)]">
                    <img :src="imgMenuProyectos" class="w-[14px] h-[14px] object-contain flex-shrink-0" />
                    <span class="truncate mt-[1px] ml-1">{{ selectedProject.titulo.replace('.exe', '') }}</span>
                </button>

                <!-- Ventanas extra (juegos, compilador) -->
                <button v-for="win in openWindows" :key="win.id" @click="toggleMinimize(win.id)" :class="['h-full px-2 sm:px-3 flex items-center gap-1 sm:gap-2 text-white text-[12px] sm:text-[13px] rounded-sm min-w-[80px] sm:min-w-[120px] max-w-[150px] truncate border flex-shrink-0 transition-all cursor-pointer', win.minimized ? 'bg-[#1b5c4d] border-[#0f332a] opacity-80' : 'bg-[#0f332a] border-[#081a15] shadow-[inset_1px_1px_4px_rgba(0,0,0,0.5)]']">
                    <img v-if="win.icon.includes('/')" :src="win.icon" class="w-[14px] h-[14px] object-contain flex-shrink-0" />
                    <span v-else>{{ win.icon }}</span>
                    <span class="truncate mt-[1px] ml-1">{{ win.title }}</span>
                </button>
            </div>
        </div>
        
        <div class="h-full bg-gradient-to-b from-[#257561]/90 to-[#0f332a]/90 border-l-[2px] border-[#0f332a]/50 px-2 sm:px-4 flex items-center gap-2 sm:gap-4 text-white text-[11px] sm:text-[13px] flex-shrink-0 shadow-[inset_1px_0px_2px_rgba(255,255,255,0.2)]">
            <svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4 sm:w-5 sm:h-5">
              <path d="M16 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4H16C17.1 4 18 4.9 18 6V8H20C21.1 8 22 8.9 22 10V14C22 15.1 21.1 16 20 16H18V18C18 19.1 17.1 20 16 20ZM4 6V18H16V6H4ZM18 10V14H20V10H18ZM6 8H14V16H6V8Z"/>
            </svg>
            <span class="hidden sm:inline">{{ currentDate }}</span>
            <span>{{ currentTime }}</span>
        </div>
    </div>

    <!-- MENÚ DE INICIO -->
    <div v-if="isStartMenuOpen" class="fixed bottom-[40px] left-0 w-[280px] sm:w-[320px] bg-white border-[2px] border-[#16483c]/80 rounded-t-lg flex flex-col z-[3001] shadow-[4px_-4px_15px_rgba(0,0,0,0.4)] overflow-hidden font-sans backdrop-blur-sm">
        <div class="bg-gradient-to-b from-[#16483c]/95 to-[#0f332a]/95 p-3 h-[60px] flex items-center gap-3 text-white border-b-[2px] border-[#eaaa54]">
            <div class="w-10 h-10 bg-[#eadecd] rounded-[4px] flex items-center justify-center border-[2px] border-white/80 overflow-hidden shadow-sm">
                <img :src="imgMichiPerfil" alt="Perfil" class="w-full h-full object-cover" />
            </div>
            <span class="font-bold text-[16px] sm:text-[18px] [text-shadow:1px_1px_2px_#000]">Marco Vinicio</span>
        </div>
        
        <div class="flex bg-white min-h-[350px]">
            <div class="w-[58%] flex flex-col p-2 bg-white overflow-hidden">
                <button @click="scrollToTop" class="flex items-center gap-2 p-2 hover:bg-[#16483c] hover:text-white rounded-[2px] text-left transition-colors group cursor-pointer w-full">
                    <div class="w-[25px] sm:w-[30px] flex justify-center flex-shrink-0">
                        <img :src="imgIconoVentana" alt="Inicio" class="w-[20px] sm:w-[24px] object-contain" />
                    </div>
                    <span class="font-bold text-[12px] sm:text-[13px] truncate w-full">Ir al inicio</span>
                </button>
                <div class="border-t border-gray-300 my-1 mx-2"></div>
                <p class="text-[10px] sm:text-[11px] text-gray-400 font-bold ml-2 mt-2 mb-1 uppercase truncate w-full">Proyectos Extra</p>
                
                <button @click="openApp('Flangry Bird', imgMenuFlangry, 'iframe', 'https://flangrybird.netlify.app/')" class="flex items-center gap-2 p-2 hover:bg-[#16483c] hover:text-white rounded-[2px] text-left transition-colors group cursor-pointer w-full">
                    <div class="w-[25px] sm:w-[30px] flex justify-center flex-shrink-0">
                        <img :src="imgMenuFlangry" alt="Flangry Bird" class="w-[20px] sm:w-[24px] object-contain" />
                    </div>
                    <div class="flex flex-col overflow-hidden w-full">
                      <span class="font-bold text-[11px] sm:text-[13px] truncate w-full">Flangry Bird</span>
                      <span class="text-[10px] sm:text-[11px] text-gray-500 group-hover:text-gray-200 truncate w-full">Juego en Web</span>
                    </div>
                </button>
                
                <button @click="openApp('Paint with Marvin', imgMenuPaint, 'java', 'Herramienta de dibujo construida en Canvas con paleta de colores indexada y exportación de imágenes.', 'https://github.com/MarcoVinicio')" class="flex items-center gap-2 p-2 hover:bg-[#16483c] hover:text-white rounded-[2px] text-left transition-colors group cursor-pointer w-full">
                    <div class="w-[25px] sm:w-[30px] flex justify-center flex-shrink-0">
                        <img :src="imgMenuPaint" alt="Paint" class="w-[20px] sm:w-[24px] object-contain" />
                    </div>
                    <div class="flex flex-col overflow-hidden w-full">
                      <span class="font-bold text-[11px] sm:text-[13px] truncate w-full">Paint with Marvin</span>
                      <span class="text-[10px] sm:text-[11px] text-gray-500 group-hover:text-gray-200 truncate w-full">App Java</span>
                    </div>
                </button>
                
                <button @click="openApp('Compilador Akirani', imgMenuCompilador, 'java', 'Analizador léxico y sintáctico hecho desde cero para procesar y evaluar código. Un proyecto complejo de estructura de datos.', 'https://github.com/MarcoVinicio')" class="flex items-center gap-2 p-2 hover:bg-[#16483c] hover:text-white rounded-[2px] text-left transition-colors group cursor-pointer w-full">
                    <div class="w-[25px] sm:w-[30px] flex justify-center flex-shrink-0">
                        <img :src="imgMenuCompilador" alt="Compilador" class="w-[20px] sm:w-[24px] object-contain" />
                    </div>
                    <div class="flex flex-col overflow-hidden w-full">
                      <span class="font-bold text-[11px] sm:text-[13px] truncate w-full">Compilador Akirani</span>
                      <span class="text-[10px] sm:text-[11px] text-gray-500 group-hover:text-gray-200 truncate w-full">App Java</span>
                    </div>
                </button>

                <div class="mt-auto flex items-center justify-between p-2 hover:bg-[#16483c] hover:text-white cursor-pointer group rounded-[2px] w-full overflow-hidden">
                  <span class="font-bold text-[11px] sm:text-[12px] leading-tight pr-1 truncate">Todos los programas</span>
                  <div class="w-4 h-4 bg-[#4ade80] rounded-full flex items-center justify-center shadow-sm flex-shrink-0">
                    <span class="text-[#16483c] text-[8px] ml-[1px]">▶</span>
                  </div>
                </div>
            </div>
            
            <div class="w-[42%] bg-[#e6ebe9] border-l border-[#c5d5d0] p-1.5 sm:p-2 flex flex-col gap-1 overflow-hidden">
                <button @click="handleScrollFromTaskbar('proyectos')" class="flex items-center gap-1 sm:gap-2 p-1.5 hover:bg-[#16483c] hover:text-white rounded-[2px] text-left text-[11px] sm:text-[12px] text-[#16483c] font-semibold transition-colors group cursor-pointer w-full">
                  <img :src="imgMenuProyectos" class="w-[20px] sm:w-[24px] h-[20px] sm:h-[24px] flex-shrink-0 object-contain" alt="Proyectos" />
                  <span class="truncate w-full text-left">Proyectos</span>
                </button>
                <button @click="handleScrollFromTaskbar('tecnologias')" class="flex items-center gap-1 sm:gap-2 p-1.5 hover:bg-[#16483c] hover:text-white rounded-[2px] text-left text-[11px] sm:text-[12px] text-[#16483c] font-semibold transition-colors group cursor-pointer w-full">
                  <img :src="imgMenuTecnologias" class="w-[20px] sm:w-[24px] h-[20px] sm:h-[24px] flex-shrink-0 object-contain" alt="Tecnologías" />
                  <span class="truncate w-full text-left">Tecnologías</span>
                </button>
                <div class="border-t border-[#c5d5d0] my-1 mx-1"></div>
                <button @click="handleScrollFromTaskbar('sobre-mi')" class="flex items-center gap-1 sm:gap-2 p-1.5 hover:bg-[#16483c] hover:text-white rounded-[2px] text-left text-[11px] sm:text-[12px] text-[#16483c] font-semibold transition-colors group cursor-pointer w-full">
                  <img :src="imgMenuSobreMi" class="w-[20px] sm:w-[24px] h-[20px] sm:h-[24px] flex-shrink-0 object-contain" alt="Sobre mí" />
                  <span class="truncate w-full text-left">Sobre mí</span>
                </button>
                <button @click="handleScrollFromTaskbar('contacto')" class="flex items-center gap-1 sm:gap-2 p-1.5 hover:bg-[#16483c] hover:text-white rounded-[2px] text-left text-[11px] sm:text-[12px] text-[#16483c] font-semibold transition-colors group cursor-pointer w-full">
                  <img :src="imgMenuContacto" class="w-[20px] sm:w-[24px] h-[20px] sm:h-[24px] flex-shrink-0 object-contain" alt="Contacto" />
                  <span class="truncate w-full text-left">Contacto</span>
                </button>
            </div>
        </div>

        <div class="bg-gradient-to-b from-[#16483c]/95 to-[#0f332a]/95 h-[42px] flex items-center justify-end px-3 gap-3 sm:gap-4 border-t-2 border-[#0f332a]/50">
            <button class="flex items-center gap-1 sm:gap-1.5 text-white text-[10px] sm:text-[11px] hover:underline cursor-pointer group flex-shrink-0">
              <div class="w-5 h-5 bg-[#eaaa54] rounded-sm flex items-center justify-center shadow-inner border border-white/30 group-hover:brightness-110">
                <span class="text-[10px]">🔑</span>
              </div>
              Cerrar sesión
            </button>
            <button class="flex items-center gap-1 sm:gap-1.5 text-white text-[10px] sm:text-[11px] hover:underline cursor-pointer group flex-shrink-0">
              <div class="w-5 h-5 bg-[#e5675c] rounded-sm flex items-center justify-center shadow-inner border border-white/30 group-hover:brightness-110">
                <span class="text-[10px] text-white">⏻</span>
              </div>
              Apagar equipo
            </button>
        </div>
    </div>

    <!-- ==========================================
         VENTANAS EMERGENTES FLOTANTES
    =========================================== -->
    <div v-for="win in openWindows" :key="win.id" v-show="!win.minimized" 
         :style="{ top: win.y + 'px', left: win.x + 'px', zIndex: win.zIndex }"
         :class="['fixed bg-[#d6c7b3] border-[3px] border-[#16483c] rounded-[2px] shadow-[8px_8px_0px_rgba(0,0,0,0.25)] flex flex-col font-sans overflow-hidden', (win.type === 'iframe' || win.type === 'java') ? 'w-[95%] md:w-[800px]' : 'w-[95%] md:w-[550px]']">
        
        <div @mousedown="startDrag($event, win)" @touchstart="startDrag($event, win)" class="bg-[#16483c] text-[#f4efe1] px-2 py-1.5 flex justify-between items-center border-b-[2px] border-[#222] flex-shrink-0 cursor-move min-w-0">
            <div class="flex items-center gap-2 pointer-events-none min-w-0 pr-2">
                <img v-if="win.icon.includes('/')" :src="win.icon" class="w-[16px] h-[16px] object-contain flex-shrink-0" />
                <span v-else class="text-[16px] flex-shrink-0">{{win.icon}}</span>
                <span class="font-['VT323'] font-bold text-[22px] tracking-wide mt-1 select-none truncate">{{win.title}}</span>
            </div>
            <div class="flex gap-[2px] flex-shrink-0">
                <button @mousedown.stop @touchstart.stop @click="toggleMinimize(win.id)" class="w-[18px] h-[18px] bg-[#eadabd] border-[2px] border-[#222] flex items-center justify-center shadow-[inset_1px_1px_0px_#fff,inset_-1px_-1px_0px_#a19076] active:shadow-[inset_1px_1px_0_#a19076,inset_-1px_-1px_0_#fff] outline-none cursor-pointer">
                  <span class="text-[#222] text-[10px] font-sans font-bold leading-none mt-[-4px]">_</span>
                </button>
                <button @mousedown.stop @touchstart.stop @click="closeApp(win.id)" class="w-[18px] h-[18px] bg-[#eadabd] border-[2px] border-[#222] flex items-center justify-center shadow-[inset_1px_1px_0px_#fff,inset_-1px_-1px_0px_#a19076] active:shadow-[inset_1px_1px_0_#a19076,inset_-1px_-1px_0_#fff] outline-none cursor-pointer">
                  <span class="text-[#222] text-[10px] font-sans font-bold leading-none mt-[-2px]">x</span>
                </button>
            </div>
        </div>
        
        <div class="flex-grow bg-[#f5eedf] border-[2px] border-t-0 border-[#222] shadow-[inset_2px_2px_0px_#fff,inset_-2px_-2px_0px_#d1c2ac] flex flex-col relative overflow-hidden">
            <template v-if="win.type === 'iframe'">
               <div class="w-full flex-grow h-[50vh] md:h-[60vh] bg-black p-0 m-0 relative overflow-hidden">
                   <iframe :src="win.content" class="iframe-juego absolute top-1/2 left-1/2 border-none block" allowfullscreen></iframe>
               </div>
            </template>
            
            <template v-else-if="win.type === 'java'">
               <div class="bg-[#0c0c0c] flex-grow p-2 md:p-4 font-mono text-[14px] text-[#4ade80] overflow-y-auto shadow-[inset_4px_4px_10px_rgba(0,0,0,0.8)] border border-[#333] flex flex-col m-1">
                  <pre class="text-[#4ade80] mb-2 md:mb-4 text-[6px] sm:text-[8px] md:text-[12px] leading-[1.1] select-none overflow-x-auto pb-1 custom-scrollbar-terminal whitespace-pre w-full max-w-full">{{ win.title === 'Paint with Marvin' ? asciiPaint : asciiCompilador }}</pre>
                  <p class="mb-2 text-[#fff] text-[12px] md:text-[14px]">Proyecto: <span class="font-bold text-[#eaaa54]">{{ win.title }}</span></p>
                  <p class="mb-4 text-[#aaa] text-[12px] md:text-[14px]">{{ win.content }}</p>
                  <p class="mb-1 text-[#888] text-[12px] md:text-[14px]">user@portfolio:~$ <span class="text-[#fff]">git clone {{ win.githubUrl }}</span></p>
                  <p class="mb-1 text-[#888] text-[12px] md:text-[14px]">user@portfolio:~$ <span class="text-[#fff]">cd {{ win.title.replace(/\s+/g, '-').toLowerCase() }}</span></p>
                  <p class="mb-4 text-[#888] text-[12px] md:text-[14px] whitespace-pre-wrap break-words">user@portfolio:~/{{ win.title.replace(/\s+/g, '-').toLowerCase() }}$ <span class="text-[#fff] animate-blink font-bold">_</span></p>
                  <div class="mt-auto pt-4 flex justify-between items-center">
                     <a :href="win.githubUrl" target="_blank" class="bg-[#4ade80] text-[#0c0c0c] px-2 py-1 md:px-4 md:py-1.5 font-bold hover:bg-[#329e84] transition-colors no-underline text-[10px] md:text-[14px]">
                       [ EXECUTE: ENTER REPOSITORY ]
                     </a>
                  </div>
               </div>
            </template>
        </div>
    </div>
    
    <!-- ==========================================
         MODAL PANTALLA COMPLETA DE LA GALERÍA
    =========================================== -->
    <div v-if="isGalleryModalOpen && selectedProject" @click.self="closeGalleryModal" class="fixed inset-0 z-[6000] bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
      
      <div class="w-full max-w-[1000px] bg-[#d6c7b3] border-[2px] border-[#222] p-[6px] shadow-[8px_8px_0px_rgba(0,0,0,0.5)] flex flex-col relative animate-slide-up z-10">
        
        <div class="bg-[#16483c] border-[2px] border-[#222] text-white px-2 sm:px-3 h-[38px] flex justify-between items-center mb-[6px] shadow-[inset_2px_2px_0px_rgba(255,255,255,0.15),inset_-2px_-2px_0px_rgba(0,0,0,0.3)] min-w-0">
          <div class="flex items-center gap-2 font-['VT323'] text-[20px] sm:text-[22px] tracking-wide text-[#f4efe1] mt-[2px] min-w-0">
            <img src="/src/views/portfolio/icons/Windowsfolder.webp" alt="Visor de Fotos" class="w-5 h-5 object-contain flex-shrink-0"/>
            <span class="truncate">Visor_Fotos.exe - 0{{ currentImageIndex + 1 }}_IMAGEN.WEBP</span>
          </div>
          <div class="flex gap-[4px] flex-shrink-0">
            <button @click="closeGalleryModal" class="w-[16px] sm:w-[20px] h-[16px] sm:h-[20px] bg-[#eadabd] border-[2px] border-[#222] flex items-center justify-center shadow-[inset_1px_1px_0px_#fff,inset_-1px_-1px_0px_#a19076] active:shadow-none outline-none cursor-pointer">
              <span class="text-[#222] text-[10px] sm:text-[12px] font-sans font-bold leading-none mt-[-2px]">x</span>
            </button>
          </div>
        </div>
        
        <div class="bg-[#1b433a] border-[2px] border-[#222] shadow-[inset_2px_2px_0px_rgba(255,255,255,0.1),inset_-2px_-2px_0px_rgba(0,0,0,0.3)] flex flex-col relative overflow-hidden">
          <div class="relative flex flex-col items-center justify-center p-4 md:p-8 h-[60vh] md:h-[75vh]">
            
            <button @click.stop="prevImage" class="absolute left-2 md:left-6 top-1/2 transform -translate-y-1/2 bg-[#eadabd] border-[2px] border-[#222] text-[#222] w-[30px] sm:w-[35px] h-[30px] sm:h-[35px] flex items-center justify-center font-bold shadow-[2px_2px_0px_rgba(0,0,0,0.4)] active:translate-y-[2px] active:shadow-none z-10 cursor-pointer transition-transform hover:scale-110"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" height="48px" width="48px" fill="#000000"><path d="M28,34L18,24L28,14V34Z"/></svg></button>
            <button @click.stop="nextImage" class="absolute right-2 md:right-6 top-1/2 transform -translate-y-1/2 bg-[#eadabd] border-[2px] border-[#222] text-[#222] w-[30px] sm:w-[35px] h-[30px] sm:h-[35px] flex items-center justify-center font-bold shadow-[2px_2px_0px_rgba(0,0,0,0.4)] active:translate-y-[2px] active:shadow-none z-10 cursor-pointer transition-transform hover:scale-110"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" height="48px" width="48px" fill="#000000"><path d="M20,34V14L30,24L20,34Z"/></svg></button>
            
            <div @click.self="closeGalleryModal" class="bg-black border-[3px] border-[#222] w-[95%] sm:w-[85%] h-[85%] flex justify-center items-center shadow-[inset_4px_4px_10px_rgba(0,0,0,0.6),2px_2px_0px_rgba(255,255,255,0.1)] p-2 cursor-pointer group">
               <iframe v-if="selectedProject.galeria[currentImageIndex]?.tipo === 'youtube'" :src="selectedProject.galeria[currentImageIndex].url" :title="selectedProject.galeria[currentImageIndex].caption" class="w-full h-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
               <video v-else-if="selectedProject.galeria[currentImageIndex]?.tipo === 'video'" @click.stop :src="selectedProject.galeria[currentImageIndex].url" controls class="max-w-full max-h-full"></video>
               <img v-else @click.stop :src="selectedProject.galeria[currentImageIndex]?.url || selectedProject.imagen" class="max-w-full max-h-full object-contain transition-transform duration-300 group-hover:scale-105" />
            </div>
            
            <p class="font-mono text-[#eaaa54] text-[11px] sm:text-[12px] md:text-[14px] mt-4 text-center px-4 sm:px-8 bg-[#0a1e19] border-[1px] border-[#0e2b23] p-1 shadow-[inset_1px_1px_2px_rgba(0,0,0,0.5)]">
              {{ selectedProject.galeria[currentImageIndex]?.caption || 'Vista principal del proyecto' }}
            </p>
          </div>

          <div class="bg-[#d5ccba] border-t-[2px] border-[#222] px-3 h-[30px] flex justify-between items-center shadow-[inset_2px_2px_0px_#fff,inset_-2px_-2px_0px_#a19076]">
            <span class="font-sans font-bold text-[#444] text-[10px] uppercase tracking-wider mt-[1px]">ARCHIVO ACTUAL</span>
            <span class="font-sans font-bold text-[#444] text-[10px] uppercase tracking-wider mt-[1px]">0{{ currentImageIndex + 1 }} / 0{{ selectedProject.galeria.length }}</span>
          </div>
        </div>
        
      </div>
    </div>

    <audio ref="audioPlayer" :src="currentSong" @ended="isPlaying = false" @timeupdate="updateCurrentTime"></audio>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'
import RetroNavBar from './RetroNavBar.vue'

// Importamos los archivos de canciones
import songComoEnCasita from './songs/comoEnCasita.aac'
import songMiCancion from './songs/MiCancion.aac'
import songMusicaPirata from './songs/musicaPiratanyehhe.aac'
import songPenta from './songs/yoCuandoMeSacoUnaPenta.aac'

import imgCV from './icons/cv.webp'
import imgNetHogarena from './icons/nethogarena.webp'
import imgIdnty from './icons/idnty.webp'
import imgLummy from './icons/lummy.webp'

// NUEVOS ICONOS PARA EL MENÚ DE INICIO Y CONTACTO
import imgContactar from './icons/contactar.webp'
import imgContacto from './icons/contacto.webp'
import imgCorreo from './icons/correo.webp'
import imgGithub from './icons/github.webp'
import imgLinkedin from './icons/linkedIn.webp'

import imgMichiPerfil from './icons/menuInicio_michiFotoPerfil.webp'
import imgMenuFlangry from './icons/menuInicio_flangryBirds.webp'
import imgMenuPaint from './icons/menuInicio_paintWithMarVin.webp' 
import imgMenuCompilador from './icons/compiladorakirani.png'
import imgMenuProyectos from './icons/menuInicio_proyectos.webp'
import imgMenuTecnologias from './icons/menuInicio_tecnologias.webp'
import imgMenuSobreMi from './icons/menuInicio_sobreMi.webp'
import imgMenuContacto from './icons/menuInicio_contacto.webp'
import imgInicio from './icons/inicio.webp' 
import imgIconoVentana from './icons/iconoDeVentana.webp'
import imgMenuVentanaCmd from './icons/menuInicio_iconoDeVentanaDeCMD.webp' 

// Imágenes del Escritorio (Nuevas)
import imgEscritorio from './icons/escritorio.png'
import imgEstanteria from './icons/estanteria.png'
import imgNotita from './icons/notita.png'
import imgPopUpCafe from './icons/popUpCafe.png'
import imgPopUpJueguito from './icons/popUpJueguito.png'

// --- TEXTOS ASCII ---
const asciiPaint = 
"  ____        _        _               _ _   _        __  __          __     ___        \n" +
" |  _ \\ __ _(_)_ __ | |_  __     _(_) |_| |__   |  \\/  | __ _ _ _\\ \\   / (_)_ __  \n" +
" | |_) / _` | | '_ \\| __| \\ \\ /\\ / / | __| '_ \\  | |\\/| |/ _` | '__\\ \\ / /| | '_ \\ \n" +
" |  __/ (_| | | | | | |_   \\ V  V /| | |_| | | | | |  | | (_| | |   \\ V / | | | | |\n" +
" |_|   \\__,_|_|_| |_|\\__|   \\_/\\_/ |_|\\__|_| |_| |_|  |_|\\__,_|_|    \\_/  |_|_| |_|";

const asciiCompilador = 
"    ____                                         _ _          _                    _   _   _             _ \n" +
"   / ___|___  _ __ ___  _ __ (_) | __ _  __| | ___  _ __     / \\  | | _(_)_ __ __ _ _ __ (_)  \n" +
"  | |   / _ \\| '_ ` _ \\| '_ \\| | |/ _` |/ _` |/ _ \\| '__|   / _ \\ | |/ / | '__/ _` | '_ \\| |  \n" +
"  | |__| (_) | | | | | | |_) | | | (_| | (_| | (_) | |     / ___ \\|   <| | | | (_| | | | | |  \n" +
"   \\____\\___/|_| |_| |_| .__/|_|_|\\__,_|\\__,_|\\___/|_|    /_/   \\_\\_|\\_\\_|_|  \\__,_|_| |_|_|  \n" +
"                       |_|                                                                    ";

// ============================================
// FUNCIONES NUEVAS: Scroll, CV y Redes
// ============================================
const handleScroll = async (id) => {
  if (selectedProject.value) {
    cerrarProyecto()
    await nextTick()
  }
  const element = document.getElementById(id)
  if (element) {
    const yOffset = -130 
    const y = element.getBoundingClientRect().top + window.scrollY + yOffset
    window.scrollTo({ top: y, behavior: 'smooth' })
  }
}

const descargarCV = () => {
  const pdfRuta = `${import.meta.env.BASE_URL}Marco_Gonzalez_CV.pdf`
  const link = document.createElement('a')
  link.href = pdfRuta
  link.download = 'Marco_Gonzalez_CV.pdf'
  document.body.appendChild(link)
  link.click()
  link.remove()
}

const openExternal = (url) => {
  window.open(url, '_blank')
}

// ============================================
// LÓGICA DE LA VISTA DETALLADA DEL PROYECTO
// ============================================
const selectedProject = ref(null)
const currentImageIndex = ref(0)
const isGalleryModalOpen = ref(false)

const abrirProyecto = (proyecto) => {
  selectedProject.value = proyecto
  currentImageIndex.value = 0
  window.scrollTo({ top: 0, behavior: 'smooth' })
  nextTick(() => { observeElements() })
}

const cerrarProyecto = () => {
  selectedProject.value = null
  nextTick(() => { 
    handleScroll('proyectos')
    observeElements() 
  })
}

const selectImage = (index) => {
  currentImageIndex.value = index
}

const nextImage = () => {
  if (!selectedProject.value) return
  if (currentImageIndex.value < selectedProject.value.galeria.length - 1) {
    currentImageIndex.value++
  } else {
    currentImageIndex.value = 0 
  }
}

const prevImage = () => {
  if (!selectedProject.value) return
  if (currentImageIndex.value > 0) {
    currentImageIndex.value--
  } else {
    currentImageIndex.value = selectedProject.value.galeria.length - 1
  }
}

const openGalleryModal = () => {
  isGalleryModalOpen.value = true
}

const closeGalleryModal = () => {
  isGalleryModalOpen.value = false
}

const handleGlobalKeydown = (e) => {
  if (e.key === 'Escape' && isGalleryModalOpen.value) {
    closeGalleryModal()
  }
}

// ============================================
// LÓGICA DE ANIMACIÓN AL HACER SCROLL
// ============================================
let intersectionObserver = null
// Ref para saber si la sección de inicio es visible y ocultar el footer
const isInicioVisible = ref(false);

const observeElements = () => {
  if (intersectionObserver) intersectionObserver.disconnect()
  
  intersectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      // Si el elemento es la sección de inicio, actualizamos el ref
      if (entry.target.id === 'inicio') {
        isInicioVisible.value = entry.isIntersecting;
      }

      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
      }
    })
  }, { 
    threshold: 0.1, // Al menos el 10% visible
    rootMargin: "-140px 0px 0px 0px" // Ajuste para el header sticky
  })
  
  // Observar todas las secciones con fade-in
  document.querySelectorAll('.fade-in-section').forEach(el => {
    intersectionObserver.observe(el)
  })

  // Observar específicamente la sección de inicio para ocultar el footer
  const inicioSection = document.getElementById('inicio');
  if (inicioSection) {
    intersectionObserver.observe(inicioSection);
  }
}

// ============================================
// DATOS DE PROYECTOS Y HERRAMIENTAS
// ============================================
const filtro = ref('todos') 
const proyectos = [
  { 
    id: 1, 
    titulo: 'NetHogareña.exe', 
    categoria: 'web', 
    descripcionCorta: 'Servicios para el hogar',
    descripcion: 'Plataforma web que conecta hogares de Culiacán con técnicos de plomería, electricidad, cerrajería y mantenimiento general. Incluye perfiles, búsqueda y contratación de servicios, pagos y reseñas.',
    imagen: imgNetHogarena,
    galeria: [
      { tipo: 'youtube', url: 'https://www.youtube-nocookie.com/embed/vnXOdmrfGXo', thumbnail: 'https://img.youtube.com/vi/vnXOdmrfGXo/hqdefault.jpg', caption: 'Demostración de NetHogareña.' }
    ],
    stack: ['Vue.js', 'Supabase'],
    infoExtra: 'NetHogareña es un proyecto académico desarrollado en equipo para Ingeniería en Sistemas Computacionales en el Instituto Tecnológico de Culiacán. La plataforma conecta clientes con técnicos locales, permite gestionar perfiles y servicios, e incluye funciones de autenticación, pagos, reseñas y notificaciones. La búsqueda por geolocalización quedó como mejora pendiente.',
    caracteristicas: [
      'Registro, inicio de sesión y roles para clientes y técnicos',
      'Perfiles de técnicos y gestión de servicios',
      'Pagos con comisión del 6% por servicio',
      'Reseñas y calificaciones después del servicio',
      'Panel de administración para gestionar la plataforma',
      'Notificaciones y actualizaciones del servicio',
      'Geolocalización de técnicos: pendiente de implementar'
    ],
    paginaUrl: 'https://nethogar.online/'
  },
  { 
    id: 2, 
    titulo: 'IDNTY_Store.exe', 
    categoria: 'web', 
    descripcionCorta: 'Moda conectada con QR único',
    descripcion: 'Aplicación web para la experiencia digital de la marca de moda IDNTY. Cada prenda cuenta con un código QR único que permite reclamarla y vincularla al clóset digital del usuario.',
    imagen: imgIdnty,
    galeria: [
      { url: imgIdnty, caption: 'IDNTY: experiencia de moda conectada.' }
    ],
    stack: ['Vue.js 3', 'Node.js', 'Supabase'],
    infoExtra: 'Desarrollé la aplicación web MVP de IDNTY para conectar prendas físicas con una experiencia digital. Los usuarios pueden registrarse, escanear el QR único de una prenda y reclamarla en su clóset digital. La plataforma también incluye publicación y exploración de prendas de segunda mano, así como un foro de comunidad. Por solicitud del cliente, se retiró la funcionalidad de avatares.',
    caracteristicas: [
      'Autenticación y perfiles de usuario con Supabase',
      'Escaneo de QR único para reclamar cada prenda',
      'Clóset digital con historial y detalles de las prendas',
      'Un solo propietario por prenda reclamada',
      'Marketplace de reventa entre usuarios con contacto directo',
      'Foro de comunidad con publicaciones categorizadas',
      'Seguridad de datos con políticas RLS',
      'Interfaz responsive con enfoque mobile-first',
      'Avatares eliminados por solicitud del cliente'
    ],
    paginaUrl: 'https://idnty.digital/'
  },
  { 
    id: 3, 
    titulo: 'Lummy.exe', 
    categoria: 'juegos', 
    descripcionCorta: 'Videojuego educativo gamificado',
    descripcion: 'Software educativo desarrollado en Unity para apoyar la alfabetización inicial y el pensamiento lógico-matemático de estudiantes de primaria, mediante actividades lúdicas contextualizadas en la vida cotidiana y el entorno rural de Sinaloa.',
    imagen: imgLummy,
    galeria: [
      { tipo: 'youtube', url: 'https://www.youtube-nocookie.com/embed/1k_7tl6UeMo', thumbnail: 'https://img.youtube.com/vi/1k_7tl6UeMo/hqdefault.jpg', caption: 'Video promocional de Lummy.' },
      { tipo: 'youtube', url: 'https://www.youtube-nocookie.com/embed/mCapiGb9M7w', thumbnail: 'https://img.youtube.com/vi/mCapiGb9M7w/hqdefault.jpg', caption: 'Gameplay de Lummy.' },
      { url: imgLummy, caption: 'Lummy: aprendizaje mediante juego y contexto local.' }
    ],
    stack: ['Unity', 'C#'],
    infoExtra: 'Lummy es un proyecto académico de software educativo creado para apoyar el aprendizaje de lectura inicial y matemáticas en estudiantes de primaria. Sus actividades utilizan elementos familiares de Sinaloa para acercar conceptos como conteo, operaciones y lectura al contexto de los niños. El proyecto combina gamificación, niveles progresivos y retroalimentación inmediata. Se desarrolló con Unity y C# y se evaluó mediante una intervención educativa con pruebas antes y después de su uso.',
    caracteristicas: [
      'Actividades de alfabetización inicial y comprensión lectora',
      'Ejercicios de conteo, operaciones y razonamiento lógico-matemático',
      'Gamificación con niveles progresivos y recompensas',
      'Elementos gráficos y narrativos inspirados en el entorno de Sinaloa',
      'Desarrollado con Unity y C#',
      'Evaluación educativa con pruebas pretest y postest',
      'Primer lugar en la Feria de Ingenierías del TecNM campus Culiacán'
    ],
  },
  { 
    id: 4, 
    titulo: 'Compilador_Akirani.exe', 
    categoria: 'software', 
    descripcionCorta: 'Compilador de lenguaje propio',
    descripcion: 'Compilador para Akirani, un lenguaje propio. Incluye reconocimiento de tokens, análisis sintáctico y semántico, validación de tipos y generación de código intermedio en forma de triples.',
    imagen: imgMenuCompilador,
    galeria: [
      { url: imgMenuCompilador, caption: 'Compilador Akirani desarrollado en Java.' }
    ],
    stack: ['Java', 'Estructuras de Datos'],
    infoExtra: `Akirani es un lenguaje de programación pequeño diseñado para este proyecto. Su compilador reconoce tokens, analiza la estructura del programa, verifica declaraciones y tipos, y genera una representación intermedia mediante triples.

Gramática simplificada (BNF):
Program ::= "class" Identifier VarDeclaration* "{" Statement* "}"
VarDeclaration ::= Type Identifier ";"
Type ::= "boolean" | "int"
Statement ::= "{" Statement* "}"
            | "while" "(" Expression ")" Statement
            | "println" "(" Expression ")" ";"
            | Identifier "=" Expression ";"
Expression ::= Operand [ Operator Operand ]
Operand ::= Identifier | Integer | "true" | "false"
Operator ::= "<" | "+" | "-" | "*"
Identifier ::= Letter (Letter | Digit)*
Integer ::= Digit+

El análisis semántico detecta variables duplicadas o no declaradas y operaciones con tipos incompatibles. El código intermedio representa asignaciones y operaciones con triples.`,
    caracteristicas: [
      'Analizador léxico para palabras reservadas, identificadores y números',
      'Parser que valida la gramática y construye el análisis sintáctico',
      'Análisis semántico: variables declaradas y compatibilidad de tipos',
      'Soporta tipos int y boolean, asignaciones, while y println',
      'Generación de código intermedio usando triples',
      'Mensajes de error para código inválido o inconsistencias semánticas'
    ],
    repoUrl: 'https://github.com/MarVin717p/Compilador_Akirani'
  }
]

const proyectosFiltrados = computed(() => {
  if (filtro.value === 'todos') return proyectos
  return proyectos.filter(p => p.categoria === filtro.value)
})

const activeToolTab = ref('Frontend')

const herramientas = [
  { name: 'Vue.js', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vuejs/vuejs-original.svg', type: 'Frontend' },
  { name: 'HTML5', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg', type: 'Frontend' },
  { name: 'CSS3', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg', type: 'Frontend' },
  { name: 'PostgreSQL', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg', type: 'Backend' },
  { name: 'Supabase', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg', type: 'Backend' },
  { name: 'Unity', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/unity/unity-original.svg', type: 'Mobile' }
]

const filteredTools = computed(() => {
  return herramientas.filter(h => h.type === activeToolTab.value)
})

const extraTools = [
  { name: 'Git', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },
  { name: 'GitHub', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg' },
  { name: 'VS Code', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg' },
  { name: 'ChatGPT', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg' },
  { name: 'NPM', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/npm/npm-original-wordmark.svg' },
  { name: 'Vercel', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg' },
  { name: 'Netlify', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/netlify/netlify-original.svg' },
  { name: 'Supabase', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg' }
]

const audioPlayer = ref(null)
const isPlaying = ref(false)
const currentTimeStr = ref('0:00')

const cancionesFavoritas = [
  { titulo: 'Instalador Camtasia', url: songMusicaPirata, duracion: '2:54' },  
  { titulo: 'Home - Undertale', url: songComoEnCasita, duracion: '2:08' }, 
  { titulo: 'Meet me halfway', url: songMiCancion, duracion: '4:45' },
  { titulo: 'Hopes and dreams - Undertale', url: songPenta, duracion: '3:05' }
]

const currentSong = ref(cancionesFavoritas[0].url)

const currentSongDuration = computed(() => {
  const song = cancionesFavoritas.find(s => s.url === currentSong.value)
  return song ? song.duracion : '0:00'
})

const togglePlay = () => {
  if (!audioPlayer.value) return
  if (isPlaying.value) {
    audioPlayer.value.pause()
  } else {
    audioPlayer.value.play()
  }
  isPlaying.value = !isPlaying.value
}

const onSongSelect = () => {
  currentTimeStr.value = '0:00'
  if (isPlaying.value && audioPlayer.value) {
    setTimeout(() => {
      audioPlayer.value.play()
    }, 50)
  }
}

const updateCurrentTime = () => {
  if (!audioPlayer.value) return
  const time = audioPlayer.value.currentTime
  const minutes = Math.floor(time / 60)
  const seconds = Math.floor(time % 60).toString().padStart(2, '0')
  currentTimeStr.value = `${minutes}:${seconds}`
}

// ============================================
// LÓGICA DE BARRA DE TAREAS Y VENTANAS
// ============================================
const isStartMenuOpen = ref(false)
const openWindows = ref([])
let windowIdCounter = 0
let globalZIndex = 2002 

const currentTime = ref('')
const currentDate = ref('')
let clockInterval = null

const updateClock = () => {
  const now = new Date()
  let hours = now.getHours()
  const ampm = hours >= 12 ? 'PM' : 'AM'
  hours = hours % 12
  hours = hours ? hours : 12
  const minutes = now.getMinutes().toString().padStart(2, '0')
  currentTime.value = `${hours}:${minutes} ${ampm}`
  
  const day = now.getDate().toString().padStart(2, '0')
  const month = (now.getMonth() + 1).toString().padStart(2, '0')
  const year = now.getFullYear()
  currentDate.value = `${day}/${month}/${year}`
}

onMounted(() => {
  updateClock()
  clockInterval = setInterval(updateClock, 1000)
  window.addEventListener('keydown', handleGlobalKeydown) 
  
  // Inicializamos el observador de animaciones y visibilidad
  nextTick(() => { observeElements() })
})

onUnmounted(() => {
  clearInterval(clockInterval)
  document.removeEventListener('mousemove', onDrag)
  document.removeEventListener('mouseup', stopDrag)
  document.removeEventListener('touchmove', onDrag)
  document.removeEventListener('touchend', stopDrag)
  window.removeEventListener('keydown', handleGlobalKeydown)
  if (intersectionObserver) intersectionObserver.disconnect()
})

const toggleStartMenu = () => {
  isStartMenuOpen.value = !isStartMenuOpen.value
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
  isStartMenuOpen.value = false
}

const handleScrollFromTaskbar = (id) => {
  isStartMenuOpen.value = false
  const element = document.getElementById(id)
  if (element) {
    const yOffset = -130 
    const y = element.getBoundingClientRect().top + window.scrollY + yOffset
    window.scrollTo({ top: y, behavior: 'smooth' })
  }
}

const bringToFront = (id) => {
  const win = openWindows.value.find(w => w.id === id)
  if (win) {
    globalZIndex++
    win.zIndex = globalZIndex
  }
}

const openApp = (title, icon, type, content, githubUrl = '') => {
  if(!openWindows.value.find(w => w.title === title)) {
    globalZIndex++
    
    const isMobile = window.innerWidth < 768
    const winWidth = isMobile ? window.innerWidth * 0.95 : (type === 'iframe' || type === 'java' ? 800 : 550)
    const cascadeOffset = isMobile ? 0 : (windowIdCounter * 20)
    const startX = Math.max(0, (window.innerWidth - winWidth) / 2) + cascadeOffset
    const startY = isMobile ? 40 : Math.max(10, 100 + cascadeOffset)

    openWindows.value.push({ 
      id: windowIdCounter++, 
      title, 
      icon,
      type,
      content,
      githubUrl,
      minimized: false,
      x: startX,
      y: startY,
      zIndex: globalZIndex
    })
  } else {
    const win = openWindows.value.find(w => w.title === title)
    win.minimized = false
    bringToFront(win.id)
  }
  isStartMenuOpen.value = false
}

const closeApp = (id) => {
  openWindows.value = openWindows.value.filter(w => w.id !== id)
}

const toggleMinimize = (id) => {
  const win = openWindows.value.find(w => w.id === id)
  if (win) {
    win.minimized = !win.minimized
    if(!win.minimized) bringToFront(win.id)
  }
}

// ============================================
// LÓGICA DE ARRASTRE
// ============================================
let activeDragId = null
let startMouseX = 0
let startMouseY = 0
let startWinX = 0
let startWinY = 0

const startDrag = (e, win) => {
  bringToFront(win.id)
  activeDragId = win.id
  
  startMouseX = e.clientX || (e.touches && e.touches[0].clientX)
  startMouseY = e.clientY || (e.touches && e.touches[0].clientY)
  
  startWinX = win.x
  startWinY = win.y

  document.addEventListener('mousemove', onDrag)
  document.addEventListener('mouseup', stopDrag)
  document.addEventListener('touchmove', onDrag, { passive: false })
  document.addEventListener('touchend', stopDrag)
}

const onDrag = (e) => {
  if (activeDragId === null) return
  if(e.cancelable) e.preventDefault() 
  
  const win = openWindows.value.find(w => w.id === activeDragId)
  if (win) {
    const clientX = e.clientX || (e.touches && e.touches[0].clientX)
    const clientY = e.clientY || (e.touches && e.touches[0].clientY)
    
    const dx = clientX - startMouseX
    const dy = clientY - startMouseY
    
    win.x = startWinX + dx
    win.y = startWinY + dy
  }
}

const stopDrag = () => {
  activeDragId = null
  document.removeEventListener('mousemove', onDrag)
  document.removeEventListener('mouseup', stopDrag)
  document.removeEventListener('touchmove', onDrag)
  document.removeEventListener('touchend', stopDrag)
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=VT323&display=swap');

/* =========================================
   ANIMACIONES GLOBALES
========================================= */
.animate-slide-up { opacity: 0; animation: slideUp 0.8s cubic-bezier(0.25, 1, 0.5, 1) forwards; animation-delay: 0.2s; }
@keyframes slideUp { from { transform: translateY(60px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
.animate-blink { animation: blink 1.2s step-end infinite; }
@keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } } 
.animate-radar-scan { animation: radarScan 2.5s linear infinite; }
@keyframes radarScan { 0% { transform: translateY(-100%); } 100% { transform: translateY(500%); } }
.animate-spin-slow { animation: spin 4s linear infinite; }
@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes slowPulseLed { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
.animate-fade-in { animation: fadeIn 0.3s ease-in-out forwards; }
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

/* Clase para el Intersection Observer (Scroll Animation) */
.fade-in-section {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.6s ease-out, transform 0.6s ease-out;
  will-change: opacity, transform;
}
.fade-in-section.is-visible {
  opacity: 1;
  transform: translateY(0);
}

/* FONDOS Y SEPARADORES */
.bg-cuadricula { background-color: #eadecd; background-image: radial-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 1px), radial-gradient(rgba(0, 0, 0, 0.05) 1px, transparent 1px); background-size: 8px 8px; background-position: 1px 1px, 0 0; }
.retro-window-frame { border: 2px solid #7a6c53; box-shadow: inset 0 0 0 2px #b8a27d, inset 0 0 0 4px #7a6c53; }

.retro-horizontal-divider {
  width: 100%;
  height: 14px;
  background-color: #b8a27d; 
  border-top: 3px solid #7a6c53; 
  border-bottom: 3px solid #7a6c53; 
  box-shadow: inset 0px 3px 0px #d6c7b3, inset 0px -3px 0px #a19076;
  position: relative;
  z-index: 20;
}

/* BOTONES */
.btn-retro-primary { background-color: #16483c !important; color: white !important; border: 1px solid #222 !important; box-shadow: inset 2px 2px 0px rgba(255, 255, 255, 0.3), inset -2px -2px 0px rgba(0, 0, 0, 0.4), 3px 3px 0px #a19076 !important; transition: transform 0.1s ease, box-shadow 0.1s ease; }
.btn-retro-primary:hover { transform: translate(-1px, -1px); box-shadow: inset 2px 2px 0px rgba(255, 255, 255, 0.3), inset -2px -2px 0px rgba(0, 0, 0, 0.4), 4px 4px 0px #a19076 !important; }
.btn-retro-primary:active { transform: translate(2px, 2px); box-shadow: inset 2px 2px 0px rgba(0, 0, 0, 0.4), inset -2px -2px 0px rgba(255, 255, 255, 0.1), 1px 1px 0px #a19076 !important; }

.btn-retro-secondary { background-color: #eadabd !important; color: #222 !important; border: 1px solid #222 !important; box-shadow: inset 2px 2px 0px #ffffff, inset -2px -2px 0px #bcae96, 3px 3px 0px #a19076 !important; transition: transform 0.1s ease, box-shadow 0.1s ease; }
.btn-retro-secondary:hover { transform: translate(-1px, -1px); box-shadow: inset 2px 2px 0px #ffffff, inset -2px -2px 0px #bcae96, 4px 4px 0px #a19076 !important; }
.btn-retro-secondary:active { transform: translate(2px, 2px); box-shadow: inset 2px 2px 0px #bcae96, inset -2px -2px 0px #ffffff, 1px 1px 0px #a19076 !important; }

/* Scrollbars */
.custom-scrollbar::-webkit-scrollbar { height: 6px; }
.custom-scrollbar::-webkit-scrollbar-track { background: rgba(0,0,0,0.1); border-top: 1px solid #222; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: #bdae93; border: 1px solid #222; }
.custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #a89472; }

.custom-scrollbar-terminal::-webkit-scrollbar { height: 6px; width: 6px;}
.custom-scrollbar-terminal::-webkit-scrollbar-track { background: #111; }
.custom-scrollbar-terminal::-webkit-scrollbar-thumb { background: #333; border-radius: 4px; }
.custom-scrollbar-terminal::-webkit-scrollbar-thumb:hover { background: #4ade80; }

/* =========================================
   SKEUOMORFISMO (DISQUETE Y CASETE)
========================================= */
.hw-plastic-body { background-color: #153e34; background-image: radial-gradient(circle at 20% 25%, rgba(255,255,255,0.06) 1px, transparent 1.4px), radial-gradient(circle at 72% 68%, rgba(0,0,0,0.12) 1px, transparent 1.4px); background-size: 7px 7px, 9px 9px; box-shadow: inset 0 0 3px #071f19, inset 0 0 6px #456c60, inset 0 0 9px #0c3028, inset 11px 0 18px rgba(0,0,0,0.13), inset -9px 0 16px rgba(255,255,255,0.03), 6px 8px 12px rgba(0,0,0,0.2); border-radius: 18px; border: 2px solid #091c16; }
.disk-left-groove { position: absolute; top: 15px; left: 10px; width: 6px; height: 35px; border-radius: 10px; background-color: rgba(0,0,0,0.2); box-shadow: inset 2px 2px 4px rgba(0,0,0,0.5), inset -1px -1px 2px rgba(255,255,255,0.1); }
.hw-paper-label { background-color: #eadabd; padding: 10px 14px; position: relative; clip-path: polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%); box-shadow: inset 1px 1px 3px rgba(255,255,255,0.8), inset -1px -1px 2px rgba(0,0,0,0.05); border: 1px solid #d4c8ad; }
.paper-fold { position: absolute; top: 0; right: 0; width: 20px; height: 20px; background-color: #dcd4be; border-bottom-left-radius: 4px; box-shadow: -2px 2px 5px rgba(0,0,0,0.15); z-index: 20; }
.hw-icon-bay { background-color: #dfd7c2; border: 2px solid #c9bca0; color: #222; border-radius: 4px;}
.hw-icon-bay-dark { background-color: #1a4136; border: 2px solid #0e2b23; border-radius: 4px;}
.hw-tray { background-color: #d5ccba; border: 2px solid #b6ab98; border-radius: 8px; box-shadow: inset 3px 3px 6px rgba(0,0,0,0.15), inset -2px -2px 0px rgba(255,255,255,0.5); }

.tech-key { background-color: #f1ebd7; border: 2px solid #d4c8ad; border-bottom: 4px solid #c9ba9b; border-right: 3px solid #c9ba9b; border-radius: 6px; color: #222; font-family: Arial, sans-serif; font-size: 14px; font-weight: bold; padding: 8px 14px; display: inline-flex; align-items: center; gap: 8px; text-transform: uppercase; transition: all 0.1s ease; cursor: default; box-shadow: 4px 4px 0px rgba(0, 0, 0, 0.25), inset 1px 1px 2px rgba(255, 255, 255, 0.9), inset -1px -1px 2px rgba(0, 0, 0, 0.05); }
.tech-key:hover { transform: translate(2px, 2px); border-bottom: 2px solid #c9ba9b; border-right: 1px solid #c9ba9b; box-shadow: 2px 2px 0px rgba(0, 0, 0, 0.25), inset 1px 1px 2px rgba(255, 255, 255, 0.9), inset -1px -1px 2px rgba(0, 0, 0, 0.05); }

.disk-metal-slider { position: absolute; bottom: 0; left: 18%; width: 60%; height: 32px; background: linear-gradient(180deg, #d3dad9 0%, #a4b0ab 100%); border: 2px solid #091c16; border-bottom: none; border-radius: 8px 8px 0 0; box-shadow: inset 2px 2px 0px rgba(255,255,255,0.6), inset -2px 0px 0px rgba(0,0,0,0.1); display: flex; align-items: center; padding-left: 14px; }
.disk-metal-window { width: 10px; height: 18px; background-color: #111; border: 2px solid #333; border-radius: 2px; box-shadow: inset 1px 1px 4px #000; }
.disk-arrow-box { position: absolute; bottom: 8px; right: 16px; width: 16px; height: 20px; background-color: #0e2a22; border: 2px solid #091c16; border-radius: 4px; box-shadow: inset 2px 2px 4px rgba(0,0,0,0.6); display: flex; align-items: center; justify-content: center; color: #cfbea2; font-size: 12px; }

.hw-screw { width: 10px; height: 10px; background-color: #b2bcba; border: 1px solid #091c16; border-radius: 50%; position: absolute; box-shadow: inset 1px 1px 2px #fff, inset -1px -1px 2px rgba(0,0,0,0.5), 1px 1px 2px rgba(0,0,0,0.4); display: flex; align-items: center; justify-content: center; z-index: 50; }
.hw-screw::after { content: "x"; font-family: sans-serif; font-weight: bold; font-size: 7px; color: #444; line-height: 1; transform: rotate(45deg); }

.cassette-tape-bay { background-color: #132a24; border: 2px solid #091c16; border-radius: 6px; box-shadow: inset 2px 2px 5px rgba(0,0,0,0.7), inset -1px -1px 0px rgba(255,255,255,0.1); }
.cassette-spool { width: 40px; height: 40px; background-color: #efeadd; border-radius: 50%; border: 3px solid #091c16; box-shadow: 0 0 5px rgba(0,0,0,0.9); display: flex; align-items: center; justify-content: center; }
.spool-teeth { width: 18px; height: 18px; border-radius: 50%; border: 3px dashed #153e34; }
.magnetic-window { background-color: #0a0a0a; border: 2px solid #000; border-radius: 4px; display: flex; flex-direction: column; justify-content: center; box-shadow: inset 0px 4px 8px rgba(0,0,0,0.8); }
.magnetic-tape-strip { width: 100%; background: linear-gradient(90deg, #111, #4a3628, #111); }
.retro-music-select { background-color: #0a0a0a; color: #4ade80; border: 2px solid #000; border-radius: 4px; font-family: 'VT323', monospace; font-size: 15px; padding: 2px; outline: none; box-shadow: inset 0 2px 4px rgba(0,0,0,0.8); cursor: pointer; text-align: center; appearance: none; }
.retro-music-select:focus { border-color: #4ade80; }
.cassette-control-tray { background-color: #0e221c; border: 2px solid #091c16; border-radius: 6px; padding: 6px 10px; display: flex; align-items: center; justify-content: center; gap: 8px; box-shadow: inset 2px 2px 6px rgba(0,0,0,0.8); }
.play-pause-btn:hover { color: #4ade80 !important; }

.led-btn { background-color: #eadabd; border: 2px solid #c9bca0; border-bottom: 4px solid #bdae93; border-right: 2px solid #bdae93; border-radius: 4px; color: #222; font-family: Arial, sans-serif; font-size: 11px; font-weight: bold; padding: 10px 12px 6px 12px; position: relative; cursor: pointer; outline: none; transition: all 0.1s ease; display: flex; flex-direction: column; align-items: center; text-transform: uppercase; box-shadow: 3px 3px 0px rgba(0, 0, 0, 0.25), inset 1px 1px 2px rgba(255,255,255,0.8); }
.led-btn:hover { transform: translate(1px, 1px); border-bottom: 3px solid #bdae93; border-right: 1px solid #bdae93; box-shadow: 2px 2px 0px rgba(0, 0, 0, 0.25), inset 1px 1px 2px rgba(255,255,255,0.8); margin-bottom: 0px; }
.led-btn.active { background-color: #dfd7c2; border-bottom: 2px solid #a89472; border-right: 2px solid #c9bca0; box-shadow: inset 2px 2px 4px rgba(0,0,0,0.15); transform: translate(2px, 2px); margin-bottom: 0px; }
.led-light { position: absolute; top: 3px; left: 50%; transform: translateX(-50%); width: 14px; height: 3px; border-radius: 2px; background-color: #9aa8a1; box-shadow: inset 1px 1px 2px rgba(0,0,0,0.4); }
.led-btn.active .led-light { background-color: #4ade80; box-shadow: 0 0 6px #4ade80, inset 1px 1px 2px rgba(255,255,255,0.6); animation: slowPulseLed 2s ease-in-out infinite; }

/* =========================================
   PEGBOARD EXTREMO (HABBO STYLE)
========================================= */
.pixel-board-container {
  background-color: #cebea1;
  border-radius: 6px;
  border: 3px solid #685a42;
  box-shadow: 
    inset 4px 4px 0px #e4d9c3, 
    inset -4px -4px 0px #ad9d80, 
    8px 8px 16px rgba(0,0,0,0.25);
  padding: 4px;
}

.pixel-title-plank {
  background-color: #d5c7ab;
  border: 2px solid #685a42;
  border-radius: 4px;
  margin: 0px 4px;
  box-shadow: 
    inset 2px 2px 0px #f3ebd7, 
    inset -2px -2px 0px #a49372, 
    0px 6px 8px rgba(0,0,0,0.15);
}

.pixel-screw {
  width: 14px; height: 14px; background-color: #b2bcba; border: 1px solid #443c2c; border-radius: 50%; 
  box-shadow: inset 1px 1px 0 #fff, inset -1px -1px 2px rgba(0,0,0,0.4), 1px 1px 2px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center;
}
.pixel-screw::after { content: ""; position: absolute; width: 6px; height: 1.5px; background: #443c2c; transform: rotate(45deg); }

.pixel-cmd-btn {
  width: 32px; height: 32px; background-color: #d5c7ab; border: 2px solid #685a42; border-radius: 4px;
  display: flex; justify-content: center; align-items: center; font-size: 16px; font-weight: bold; color: #4a4232;
  box-shadow: inset 1px 1px 0 #fff, inset -1px -1px 0px #a49372;
}

.pixel-peg-area {
  background-color: #c9bba1;
  border: 2px solid #685a42;
  box-shadow: inset 4px 4px 10px rgba(0,0,0,0.15), inset -2px -2px 0px rgba(255,255,255,0.4);
  background-image:
    radial-gradient(circle, #685a42 1.5px, transparent 2px),
    linear-gradient(90deg, transparent 97%, rgba(0,0,0,0.03) 97%, rgba(0,0,0,0.03) 100%);
  background-size: 24px 24px, 120px 100%;
  margin: 4px 4px 0 4px;
}

.perspective-container { perspective: 800px; }
.hanging-tool { transform-origin: top center; transition: transform 0.1s ease-in-out; }
.hanging-tool:hover { animation: swing 0.9s ease-in-out forwards; }
@keyframes swing {
  0% { transform: rotate(0deg); }
  20% { transform: rotate(6deg); }
  40% { transform: rotate(-4deg); }
  60% { transform: rotate(2deg); }
  80% { transform: rotate(-1deg); }
  100% { transform: rotate(0deg); }
}

.metal-clip {
  width: 14px; height: 20px;
  background: linear-gradient(to right, #7a7a7a, #cfcfcf, #555);
  border: 2px solid #333; border-radius: 6px;
  box-shadow: 2px 2px 2px rgba(0,0,0,0.3);
  display: flex; justify-content: center; padding-top: 2px;
}
.metal-clip-hole {
  width: 6px; height: 10px; background-color: #222; border-radius: 3px; box-shadow: inset 1px 1px 2px #000;
}

.pixel-card {
  background-color: #f4efe1;
  border: 2px solid #685a42; border-radius: 2px;
  box-shadow: 3px 5px 8px rgba(0, 0, 0, 0.22), inset 1px 1px 0px #fff, inset -1px -1px 0px #d4c8ad;
}
.pixel-pin {
  position: absolute; width: 4px; height: 4px; background-color: #4a4232; border-radius: 50%;
  box-shadow: 0 1px 0 rgba(255,255,255,0.8);
}
.pin-left { top: 8px; left: 8px; }
.pin-right { top: 8px; right: 8px; }

.pixel-shelf {
  background: linear-gradient(to bottom, #bdad91 0%, #9e8e72 40%, #7a6a52 100%);
  border: 2px solid #685a42; 
  border-top: 3px solid #e4d9c3;
  height: 48px; 
  margin: 0 4px 4px 4px; 
  border-radius: 0 0 6px 6px;
  box-shadow: 0px 8px 12px rgba(0,0,0,0.4), inset 0px -4px 6px rgba(0,0,0,0.25);
}

.pixel-shelf-indent {
  width: 75px; 
  height: 14px;
  border-radius: 20px; 
  background-color: #5c4e38; 
  box-shadow: inset 2px 4px 6px rgba(0,0,0,0.7), inset -1px -1px 2px rgba(255,255,255,0.15);
}

/* POST-IT CON PIN ROJO Y MEDIA QUERY PARA MÓVILES */
.retro-post-it-wrapper {
  position: absolute;
  right: -35px; 
  top: 0px; 
  width: 140px;
  height: 135px;
  z-index: 40;
  transition: transform 0.2s ease-in-out;
  cursor: default;
}

@media (max-width: 768px) {
  .retro-post-it-wrapper {
    right: -5px; 
    top: 10px;
    transform: scale(0.75);
    transform-origin: top right;
  }
}

.retro-post-it-wrapper:hover {
  transform: scale(1.05) translateY(-3px);
  z-index: 50;
}

@media (max-width: 768px) {
  .retro-post-it-wrapper:hover {
    transform: scale(0.8) translateY(-3px);
  }
}

.post-it-back {
  position: absolute;
  top: 8px;
  left: 2px;
  width: 125px;
  height: 120px;
  background: linear-gradient(135deg, #e6d35c 0%, #d4bc35 100%);
  transform: rotate(-5deg);
  box-shadow: 4px 6px 10px rgba(0,0,0,0.3);
  border: 1px solid #c8b12f;
  z-index: 1;
}

.post-it-front {
  position: absolute;
  top: 0;
  left: 8px;
  width: 125px;
  height: 120px;
  background: linear-gradient(135deg, #fdf596 0%, #f7e651 100%);
  transform: rotate(4deg);
  box-shadow: 2px 4px 8px rgba(0,0,0,0.25), inset -2px -2px 6px rgba(0,0,0,0.05);
  border: 1px solid #e1d03b;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  border-bottom-right-radius: 12px 3px; 
}

.red-pushpin {
  position: absolute;
  top: 5px; 
  left: 50%;
  transform: translateX(-50%);
  width: 18px;
  height: 18px;
  background: radial-gradient(circle at 35% 35%, #ff6b6b, #d90000 50%, #800000 100%);
  border-radius: 50%;
  box-shadow: 2px 3px 5px rgba(0,0,0,0.4), inset -2px -2px 4px rgba(0,0,0,0.3);
  z-index: 10;
}

.red-pushpin::before {
  content: '';
  position: absolute;
  bottom: -8px;
  left: 50%;
  transform: translateX(-50%); 
  width: 2.5px;
  height: 10px;
  background: linear-gradient(to right, #999, #eee, #777);
  z-index: -1;
  box-shadow: 1px 1px 2px rgba(0,0,0,0.4);
}

.red-pushpin::after {
  content: '';
  position: absolute;
  bottom: -11px;
  left: 50%;
  transform: translateX(-50%);
  width: 7px;
  height: 4px;
  background: rgba(0,0,0,0.5);
  border-radius: 50%;
  filter: blur(1.5px);
  z-index: -2;
}

/* =========================================
   AJUSTES DE ZOOM PARA EL JUEGO (IFRAME)
========================================= */
.iframe-juego {
  width: 1200px; 
  height: 605px;
  transform: translate(-50%, -50%) scale(0.60); 
  transform-origin: center center;
}

@media (max-width: 768px) {
  .iframe-juego {
    width: 1200px; 
    height: 605px;
    transform: translate(-50%, -50%) scale(0.39); 
  }
}
</style>
