import React from 'react';

const RulesModal = ({ onClose }) => {
  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50 p-2 sm:p-5"
      onClick={onClose}
    >
      <div 
        className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl sm:rounded-3xl max-w-3xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto shadow-2xl relative custom-scrollbar border-2 border-orange-500/30"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-gradient-to-r from-slate-900 to-slate-800 flex justify-between items-center p-4 sm:p-6 border-b-2 border-orange-500/30 rounded-t-2xl sm:rounded-t-3xl z-10">
          <h2 className="text-lg sm:text-xl md:text-2xl font-black bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent m-0">📖 Reglamento</h2>
          <button 
            className="bg-transparent border-none text-3xl sm:text-4xl text-gray-400 cursor-pointer w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full active:bg-orange-500/20 active:text-orange-400 transition-all min-w-[40px] min-h-[40px]"
            onClick={onClose}
          >
            ×
          </button>
        </div>
        <div className="p-4 sm:p-6 md:p-8 bg-gradient-to-br from-slate-900 to-slate-800">
          <section className="mb-8">
            <h3 className="text-xl text-orange-400 font-bold mb-4 flex items-center gap-2">🎯 Objetivo del Juego</h3>
            <p className="text-gray-300 leading-relaxed mb-2">Cada jugador tiene un puntaje objetivo (configurable). El primero en alcanzarlo gana la partida completa.</p>
          </section>

          <section className="mb-8">
            <h3 className="text-xl text-orange-400 font-bold mb-4 flex items-center gap-2">🎭 Roles</h3>
            <ul className="text-gray-300 leading-relaxed pl-6 space-y-2">
              <li><strong className="text-orange-400">Jugadores Normales:</strong> Conocen la palabra secreta</li>
              <li><strong className="text-orange-400">El Impostor:</strong> NO conoce la palabra, solo recibe una pista</li>
            </ul>
          </section>

          <section className="mb-8">
            <h3 className="text-xl text-orange-400 font-bold mb-4 flex items-center gap-2">🎮 Cómo se Juega</h3>
            <ul className="text-gray-300 leading-relaxed pl-6 space-y-2">
              <li>Cada jugador ve su palabra en secreto (el impostor solo ve una pista)</li>
              <li>Se juegan X rondas (configurables) donde cada jugador dice una palabra relacionada</li>
              <li>El impostor debe intentar adivinar la palabra escuchando a los demás</li>
              <li>Los demás deben identificar quién es el impostor</li>
              <li>Después de las rondas, todos votan por quién creen que es el impostor</li>
            </ul>
          </section>

          <section className="mb-8">
            <h3 className="text-xl text-orange-400 font-bold mb-4 flex items-center gap-2">✨ Palabras Personalizadas</h3>
            <div className="bg-purple-500/10 border-2 border-purple-500/50 rounded-xl p-4 mb-3">
              <p className="text-purple-300 font-semibold mb-2">⚠️ Importante:</p>
              <ul className="text-gray-300 leading-relaxed pl-6 space-y-2 text-sm">
                <li>Las palabras personalizadas deben ser agregadas por alguien que <strong className="text-purple-300">NO esté jugando</strong></li>
                <li>Al agregar una palabra personalizada, <strong className="text-purple-300">debes incluir una pista</strong> para el impostor</li>
                <li>La pista debe ayudar al impostor a tener una idea de la palabra sin revelarla directamente</li>
                <li>Ejemplo: Palabra "Helado" → Pista "Postre frío"</li>
              </ul>
            </div>
            <p className="text-gray-300 leading-relaxed text-sm">
              Si se usan palabras personalizadas, el juego solo utilizará esas palabras y las categorías seleccionadas serán ignoradas. Esto permite crear partidas temáticas personalizadas.
            </p>
          </section>

          <section className="mb-8">
            <h3 className="text-xl text-orange-400 font-bold mb-4 flex items-center gap-2">🏆 Sistema de Puntuación</h3>
            
            <div className="bg-slate-800/50 p-4 rounded-xl mb-4 border-l-4 border-orange-500">
              <h4 className="text-base font-bold text-orange-300 mt-0 mb-2">Votación con Consenso CORRECTO:</h4>
              <ul className="text-gray-300 leading-relaxed pl-6 space-y-1">
                <li>Cada jugador que votó correctamente: <strong className="text-orange-400">+1 punto</strong></li>
                <li>El impostor: <strong className="text-orange-400">0 puntos</strong></li>
              </ul>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-xl mb-4 border-l-4 border-red-500">
              <h4 className="text-base font-bold text-red-300 mt-0 mb-2">Votación con Consenso INCORRECTO (1ra ronda):</h4>
              <ul className="text-gray-300 leading-relaxed pl-6 space-y-1">
                <li>El impostor: <strong className="text-red-400">+3 puntos</strong></li>
                <li>Se termina la partida (no hay ronda extra)</li>
              </ul>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-xl mb-4 border-l-4 border-pink-500">
              <h4 className="text-base font-bold text-pink-300 mt-0 mb-2">Votación SIN Consenso (1ra ronda):</h4>
              <ul className="text-gray-300 leading-relaxed pl-6 space-y-1">
                <li>El impostor: <strong className="text-pink-400">+1 punto</strong> inmediatamente</li>
                <li>Se juega una <strong className="text-pink-400">RONDA EXTRA</strong></li>
                <li>Todos dicen <strong className="text-pink-400">UNA palabra más</strong></li>
                <li>Hay una segunda votación</li>
              </ul>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-xl mb-4 border-l-4 border-yellow-500">
              <h4 className="text-base font-bold text-yellow-300 mt-0 mb-2">Segunda Votación (después de ronda extra):</h4>
              <ul className="text-gray-300 leading-relaxed pl-6 space-y-1">
                <li>Si lo descubren: Votantes correctos <strong className="text-yellow-400">+1 punto</strong> (impostor ya tiene 1)</li>
                <li>Si NO lo descubren: Impostor <strong className="text-yellow-400">+1 punto adicional</strong> (total 2 puntos)</li>
                <li>Si acusan a otro incorrecto: Impostor <strong className="text-yellow-400">+1 punto adicional</strong> (total 2 puntos)</li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h3 className="text-xl text-orange-400 font-bold mb-4 flex items-center gap-2">⚠️ Reglas Importantes</h3>
            <ul className="text-gray-300 leading-relaxed pl-6 space-y-2">
              <li>No puedes votar por ti mismo</li>
              <li>Se requiere mayoría clara para una acusación válida</li>
              <li>El impostor gana más puntos cuando engaña a todos</li>
              <li>La partida termina cuando alguien alcanza el puntaje objetivo</li>
            </ul>
          </section>

          <section className="mb-8">
            <h3 className="text-xl text-orange-400 font-bold mb-4 flex items-center gap-2">💡 Consejos</h3>
            <ul className="text-gray-300 leading-relaxed pl-6 space-y-2">
              <li><strong className="text-orange-400">Jugadores normales:</strong> Digan palabras relacionadas pero sin ser demasiado obvios</li>
              <li><strong className="text-orange-400">Impostor:</strong> Escucha atentamente y trata de deducir la palabra</li>
              <li><strong className="text-orange-400">Todos:</strong> Observen quién dice palabras extrañas o vagas</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default RulesModal;

