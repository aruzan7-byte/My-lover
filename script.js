// Данные для каждого сердечка
const heartData = {
    1: {
        image: 'images/heart1.jpg',
        text: 'Твоя улыбка освещает мой мир ярче тысячи звёзд... ✨'
    },
    2: {
        image: 'images/heart2.jpg',
        text: 'С тобой каждый день похож на волшебную сказку... 🌙'
    },
    3: {
        image: 'images/heart3.jpg',
        text: 'Ты делаешь меня лучше, просто находясь рядом... 💫'
    },
    4: {
        image: 'images/heart4.jpg',
        text: 'Твои глаза - это целая вселенная, в которой я хочу потеряться... 🌌'
    },
    5: {
        image: 'images/heart5.jpg',
        text: 'Каждое мгновение с тобой - это бесценный подарок... 🎁'
    },
    6: {
        image: 'images/heart6.jpg',
        text: 'Ты - моя мечта, которая стала реальностью... 💭'
    }
};

// Тексты для большого сердца (появляются постепенно)
const bigHeartTexts = [
    'Я люблю тебя за твою искренность и открытость...',
    'За то, как ты смеёшься над моими шутками...',
    'За твою доброту и тёплое сердце...',
    'За то, что ты всегда рядом, когда мне нужно...',
    'За твою красоту, внутреннюю и внешнюю...',
    'За то, как ты делаешь мою жизнь ярче каждый день...',
    'За твою улыбку, которая освещает мой мир...',
    'За каждый момент, проведённый вместе с тобой...',
    'За то, что ты понимаешь меня без слов...',
    'За твою нежность и ласку...',
    'За то, что ты веришь в меня...',
    'За твои объятия, в которых я чувствую себя дома...',
    'За то, что ты делаешь меня лучше...',
    'За твои глаза, в которых я вижу целую вселенную...',
    'За каждое утро, которое начинается с мысли о тебе...',
    'За то, что ты - это ты, моя единственная и неповторимая...',
    'Ты - моя любовь, моя жизнь, моё всё! ❤️'
];

let clickedHearts = new Set();
const totalSmallHearts = 6;
let hasKey = false;
let keyElement = null;

// Получаем элементы
const modal = document.getElementById('modal');
const modalImage = document.getElementById('modalImage');
const modalText = document.getElementById('modalText');
const closeBtn = document.querySelector('.close');
const bigHeart = document.getElementById('bigHeart');
const smallHearts = document.querySelectorAll('.small-heart');
const keyContainer = document.getElementById('keyContainer');

// Функция для обновления позиций линий
function updateLinePositions() {
    const container = document.querySelector('.container');
    const containerRect = container.getBoundingClientRect();
    const bigHeartElement = document.getElementById('bigHeart');
    const bigHeartRect = bigHeartElement.getBoundingClientRect();
    
    const centerX = bigHeartRect.left + bigHeartRect.width / 2 - containerRect.left;
    const centerY = bigHeartRect.top + bigHeartRect.height / 2 - containerRect.top;
    
    smallHearts.forEach((heart, index) => {
        const heartRect = heart.getBoundingClientRect();
        const heartCenterX = heartRect.left + heartRect.width / 2 - containerRect.left;
        const heartCenterY = heartRect.top + heartRect.height / 2 - containerRect.top;
        
        const line = document.querySelector(`.connection-line[data-line="${index + 1}"]`);
        if (line) {
            line.setAttribute('x1', heartCenterX);
            line.setAttribute('y1', heartCenterY);
            line.setAttribute('x2', centerX);
            line.setAttribute('y2', centerY);
        }
    });
}

// Обновляем позиции при загрузке и изменении размера окна
window.addEventListener('load', updateLinePositions);
window.addEventListener('resize', updateLinePositions);
setTimeout(updateLinePositions, 100);

// Автозапуск музыки
const backgroundMusic = document.getElementById('backgroundMusic');
backgroundMusic.volume = 0.5; // Громкость 50%

// Попытка запустить музыку сразу
backgroundMusic.play().catch(() => {
    // Если браузер блокирует автовоспроизведение, запустим при первом клике
    document.body.addEventListener('click', function startOnClick() {
        backgroundMusic.play();
        document.body.removeEventListener('click', startOnClick);
    }, { once: true });
});

// Обработчик для маленьких сердечек
smallHearts.forEach(heart => {
    heart.addEventListener('click', function() {
        const heartNumber = this.getAttribute('data-heart');
        
        // Отмечаем сердечко как нажатое
        this.classList.add('clicked');
        clickedHearts.add(heartNumber);
        
        // Показываем линию к центру
        const line = document.querySelector(`.connection-line[data-line="${heartNumber}"]`);
        if (line) {
            line.classList.add('active');
        }
        
        // Показываем модальное окно
        showModal(heartNumber);
        
        // Проверяем, все ли сердечки нажаты
        if (clickedHearts.size === totalSmallHearts) {
            unlockBigHeart();
        }
    });
});

// Обработчик для большого сердца
bigHeart.addEventListener('click', function() {
    if (hasKey) {
        unlockWithKey();
    }
});

// Функция показа модального окна для маленьких сердечек
function showModal(heartNumber) {
    const data = heartData[heartNumber];
    modalImage.src = data.image;
    modalText.textContent = data.text;
    modal.style.display = 'block';
    
    // Добавляем обработчик ошибки загрузки изображения
    modalImage.onerror = function() {
        this.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect fill="%23333" width="200" height="200"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" dy=".3em" fill="%23fff" font-size="16"%3EДобавьте изображение%3C/text%3E%3C/svg%3E';
    };
}

// Функция анимации для большого сердца
function showBigHeartAnimation() {
    // Скрываем обычное модальное окно и показываем специальное
    const specialModal = document.getElementById('specialModal');
    const textContainer = document.getElementById('textContainer');
    const finalImage = document.getElementById('finalImage');
    
    specialModal.style.display = 'block';
    textContainer.innerHTML = '';
    finalImage.style.display = 'none';
    
    let currentTextIndex = 0;
    
    function showNextSentence() {
        if (currentTextIndex < bigHeartTexts.length) {
            const sentence = bigHeartTexts[currentTextIndex];
            const words = sentence.split(' ');
            
            const sentenceElement = document.createElement('div');
            sentenceElement.className = 'love-text';
            
            // Создаём все слова сразу (невидимыми)
            words.forEach((word, index) => {
                const wordSpan = document.createElement('span');
                wordSpan.className = 'word';
                wordSpan.textContent = word;
                sentenceElement.appendChild(wordSpan);
                
                // Добавляем пробел после слова (кроме последнего)
                if (index < words.length - 1) {
                    const space = document.createTextNode(' ');
                    sentenceElement.appendChild(space);
                }
            });
            
            textContainer.appendChild(sentenceElement);
            
            // Автоматическая прокрутка к новому элементу
            setTimeout(() => {
                sentenceElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 100);
            
            // Показываем слова по очереди
            let wordIndex = 0;
            const wordSpans = sentenceElement.querySelectorAll('.word');
            
            function showNextWord() {
                if (wordIndex < wordSpans.length) {
                    wordSpans[wordIndex].classList.add('visible');
                    wordIndex++;
                    setTimeout(showNextWord, 300);
                } else {
                    // Переход к следующему предложению
                    currentTextIndex++;
                    setTimeout(showNextSentence, 800);
                }
            }
            
            showNextWord();
        } else {
            // Показываем финальную картинку
            setTimeout(() => {
                finalImage.style.display = 'block';
                finalImage.scrollIntoView({ behavior: 'smooth', block: 'center' });
                setTimeout(() => {
                    finalImage.classList.add('visible');
                    
                    // Показываем второе сердце через 10 секунд
                    setTimeout(() => {
                        showProposalHeart();
                    }, 10000);
                }, 100);
            }, 1500);
        }
    }
    
    function showProposalHeart() {
        const proposalHeart = document.createElement('div');
        proposalHeart.className = 'proposal-heart';
        proposalHeart.innerHTML = `
            <svg viewBox="0 0 32 29.6">
                <path d="M23.6,0c-3.4,0-6.3,2.7-7.6,5.6C14.7,2.7,11.8,0,8.4,0C3.8,0,0,3.8,0,8.4c0,9.4,9.5,11.9,16,21.2c6.1-9.3,16-12.1,16-21.2C32,3.8,28.2,0,23.6,0z"/>
            </svg>
        `;
        
        textContainer.appendChild(proposalHeart);
        
        setTimeout(() => {
            proposalHeart.scrollIntoView({ behavior: 'smooth', block: 'center' });
            proposalHeart.classList.add('visible');
            
            // При клике на сердце показываем предложение
            proposalHeart.addEventListener('click', function() {
                showProposal();
            });
        }, 100);
    }
    
    function showProposal() {
        const proposalText = document.createElement('div');
        proposalText.className = 'proposal-text';
        proposalText.textContent = 'Настя, ты будешь моей девушкой?';
        
        textContainer.appendChild(proposalText);
        
        setTimeout(() => {
            proposalText.scrollIntoView({ behavior: 'smooth', block: 'center' });
            proposalText.classList.add('visible');
        }, 100);
    }
    
    showNextSentence();
}

// Функция разблокировки большого сердца
function unlockBigHeart() {
    // Показываем ключик
    keyContainer.style.display = 'flex';
    setTimeout(() => {
        keyContainer.classList.add('visible');
        
        // Делаем ключик кликабельным
        const key = document.getElementById('key');
        keyElement = key;
        
        key.style.cursor = 'pointer';
        
        key.addEventListener('click', function() {
            // Скрываем ключик и сообщение
            keyContainer.style.opacity = '0';
            keyContainer.style.transform = 'translate(-50%, -50%) scale(0.5)';
            
            setTimeout(() => {
                keyContainer.style.display = 'none';
                hasKey = true;
                bigHeart.style.cursor = 'pointer';
            }, 500);
        });
    }, 500);
}

function unlockWithKey() {
    if (!hasKey) return;
    
    // Анимация открытия
    bigHeart.classList.add('unlocked');
    
    setTimeout(() => {
        showBigHeartAnimation();
    }, 1000);
}

// Закрытие модального окна
closeBtn.addEventListener('click', function() {
    modal.style.display = 'none';
});

// Закрытие специального модального окна
document.getElementById('specialClose').addEventListener('click', function() {
    document.getElementById('specialModal').style.display = 'none';
});

// Закрытие при клике вне модального окна
window.addEventListener('click', function(event) {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
    if (event.target === document.getElementById('specialModal')) {
        document.getElementById('specialModal').style.display = 'none';
    }
});

// Закрытие по клавише Escape
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        if (modal.style.display === 'block') {
            modal.style.display = 'none';
        }
        if (document.getElementById('specialModal').style.display === 'block') {
            document.getElementById('specialModal').style.display = 'none';
        }
    }
});
