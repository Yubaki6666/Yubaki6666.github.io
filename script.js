console.clear();

const { gsap, imagesLoaded } = window;

const buttons = {
    prev: document.querySelector(".btn--left"),
    next: document.querySelector(".btn--right"),
};
const cardsContainerEl = document.querySelector(".cards__wrapper");
const appBgContainerEl = document.querySelector(".app__bg");
const cardInfosContainerEl = document.querySelector(".info__wrapper");

// 获取所有卡片、背景图片和信息元素（直接使用HTML中固定的元素）
const cards = [
    document.querySelector('.card[data-index="0"]'),
    document.querySelector('.card[data-index="1"]'),
    document.querySelector('.card[data-index="2"]'),
    document.querySelector('.card[data-index="3"]'),
    document.querySelector('.card[data-index="4"]'),
    document.querySelector('.card[data-index="5"]'),
    document.querySelector('.card[data-index="6"]'),
    document.querySelector('.card[data-index="7"]'),
    document.querySelector('.card[data-index="8"]'),
    document.querySelector('.card[data-index="9"]'),
    document.querySelector('.card[data-index="10"]'),
    document.querySelector('.card[data-index="11"]'),
    document.querySelector('.card[data-index="12"]'),
    document.querySelector('.card[data-index="13"]'),
    document.querySelector('.card[data-index="14"]')
];

const bgImages = [
    document.querySelector('.app__bg__image[data-index="0"]'),
    document.querySelector('.app__bg__image[data-index="1"]'),
    document.querySelector('.app__bg__image[data-index="2"]'),
    document.querySelector('.app__bg__image[data-index="3"]'),
    document.querySelector('.app__bg__image[data-index="4"]'),
    document.querySelector('.app__bg__image[data-index="5"]'),
    document.querySelector('.app__bg__image[data-index="6"]'),
    document.querySelector('.app__bg__image[data-index="7"]'),
    document.querySelector('.app__bg__image[data-index="8"]'),
    document.querySelector('.app__bg__image[data-index="9"]'),
    document.querySelector('.app__bg__image[data-index="10"]'),
    document.querySelector('.app__bg__image[data-index="11"]'),
    document.querySelector('.app__bg__image[data-index="12"]'),
    document.querySelector('.app__bg__image[data-index="13"]'),
    document.querySelector('.app__bg__image[data-index="14"]')
];

const infos = [
    document.querySelector('.info[data-index="0"]'),
    document.querySelector('.info[data-index="1"]'),
    document.querySelector('.info[data-index="2"]'),
    document.querySelector('.info[data-index="3"]'),
    document.querySelector('.info[data-index="4"]'),
    document.querySelector('.info[data-index="5"]'),
    document.querySelector('.info[data-index="6"]'),
    document.querySelector('.info[data-index="7"]'),
    document.querySelector('.info[data-index="8"]'),
    document.querySelector('.info[data-index="9"]'),
    document.querySelector('.info[data-index="10"]'),
    document.querySelector('.info[data-index="11"]'),
    document.querySelector('.info[data-index="12"]'),
    document.querySelector('.info[data-index="13"]'),
    document.querySelector('.info[data-index="14"]')
];

// 当前显示的卡片索引
let currentIndex = 1; // 从第二个卡片开始，确保有前一张

// 初始化显示三张卡片
function initializeCards() {
    // 计算索引
    const prevIndex = (currentIndex - 1 + cards.length) % cards.length;
    const nextIndex = (currentIndex + 1) % cards.length;
    
    // 设置初始类名
    cards[prevIndex].classList.add('previous--card');
    cards[currentIndex].classList.add('current--card');
    cards[nextIndex].classList.add('next--card');
    
    bgImages[prevIndex].classList.add('previous--image');
    bgImages[currentIndex].classList.add('current--image');
    bgImages[nextIndex].classList.add('next--image');
    
    infos[prevIndex].classList.add('previous--info');
    infos[currentIndex].classList.add('current--info');
    infos[nextIndex].classList.add('next--info');
}

buttons.next.addEventListener("click", () => swapCards("right"));
buttons.prev.addEventListener("click", () => swapCards("left"));

function swapCards(direction) {
    // 计算当前、上一张和下一张卡片的索引
    const prevIndex = (currentIndex - 1 + cards.length) % cards.length;
    const nextIndex = (currentIndex + 1) % cards.length;
    
    // 获取当前显示的卡片元素
    const currentCardEl = cards[currentIndex];
    const previousCardEl = cards[prevIndex];
    const nextCardEl = cards[nextIndex];
    
    // 获取对应的背景图片元素
    const currentBgImageEl = bgImages[currentIndex];
    const previousBgImageEl = bgImages[prevIndex];
    const nextBgImageEl = bgImages[nextIndex];
    
    // 获取对应的信息元素
    const currentInfoEl = infos[currentIndex];
    const previousInfoEl = infos[prevIndex];
    const nextInfoEl = infos[nextIndex];

    changeInfo(direction, currentInfoEl, previousInfoEl, nextInfoEl);
    swapCardsClass(direction, currentCardEl, previousCardEl, nextCardEl, 
                  currentBgImageEl, previousBgImageEl, nextBgImageEl);

    removeCardEvents(currentCardEl);

    // 更新当前索引
    currentIndex = direction === "right" 
        ? (currentIndex + 1) % cards.length
        : (currentIndex - 1 + cards.length) % cards.length;
}

function swapCardsClass(direction, currentCardEl, previousCardEl, nextCardEl, 
                       currentBgImageEl, previousBgImageEl, nextBgImageEl) {
    // 移除所有类名
    currentCardEl.classList.remove("current--card");
    previousCardEl.classList.remove("previous--card");
    nextCardEl.classList.remove("next--card");

    currentBgImageEl.classList.remove("current--image");
    previousBgImageEl.classList.remove("previous--image");
    nextBgImageEl.classList.remove("next--image");

    currentCardEl.style.zIndex = "50";
    currentBgImageEl.style.zIndex = "-2";

    if (direction === "right") {
        previousCardEl.style.zIndex = "20";
        nextCardEl.style.zIndex = "30";

        nextBgImageEl.style.zIndex = "-1";

        currentCardEl.classList.add("previous--card");
        previousCardEl.classList.add("next--card");
        nextCardEl.classList.add("current--card");

        currentBgImageEl.classList.add("previous--image");
        previousBgImageEl.classList.add("next--image");
        nextBgImageEl.classList.add("current--image");
    } else if (direction === "left") {
        previousCardEl.style.zIndex = "30";
        nextCardEl.style.zIndex = "20";

        previousBgImageEl.style.zIndex = "-1";

        currentCardEl.classList.add("next--card");
        previousCardEl.classList.add("current--card");
        nextCardEl.classList.add("previous--card");

        currentBgImageEl.classList.add("next--image");
        previousBgImageEl.classList.add("current--image");
        nextBgImageEl.classList.add("previous--image");
    }
}

function changeInfo(direction, currentInfoEl, previousInfoEl, nextInfoEl) {
    gsap.timeline()
        .to([buttons.prev, buttons.next], {
        duration: 0.2,
        opacity: 0.5,
        pointerEvents: "none",
    })
        .to(
        currentInfoEl.querySelectorAll(".text"),
        {
            duration: 0.4,
            stagger: 0.1,
            translateY: "-120px",
            opacity: 0,
        },
        "-="
    )
        .call(() => {
        swapInfosClass(direction, currentInfoEl, previousInfoEl, nextInfoEl);
    })
        .call(() => initCardEvents())
        .fromTo(
        direction === "right"
        ? nextInfoEl.querySelectorAll(".text")
        : previousInfoEl.querySelectorAll(".text"),
        {
            opacity: 0,
            translateY: "40px",
        },
        {
            duration: 0.4,
            stagger: 0.1,
            translateY: "0px",
            opacity: 1,
        }
    )
        .to([buttons.prev, buttons.next], {
        duration: 0.2,
        opacity: 1,
        pointerEvents: "all",
    });

    function swapInfosClass(direction, currentInfoEl, previousInfoEl, nextInfoEl) {
        currentInfoEl.classList.remove("current--info");
        previousInfoEl.classList.remove("previous--info");
        nextInfoEl.classList.remove("next--info");

        if (direction === "right") {
            currentInfoEl.classList.add("previous--info");
            nextInfoEl.classList.add("current--info");
            previousInfoEl.classList.add("next--info");
        } else if (direction === "left") {
            currentInfoEl.classList.add("next--info");
            nextInfoEl.classList.add("previous--info");
            previousInfoEl.classList.add("current--info");
        }
    }
}

function updateCard(e) {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const centerPosition = {
        x: box.left + box.width / 2,
        y: box.top + box.height / 2,
    };
    let angle = Math.atan2(e.pageX - centerPosition.x, 0) * (35 / Math.PI);
    gsap.set(card, {
        "--current-card-rotation-offset": `${angle}deg`,
    });
    const currentInfoEl = cardInfosContainerEl.querySelector(".current--info");
    gsap.set(currentInfoEl, {
        rotateY: `${angle}deg`,
    });
}

function resetCardTransforms(e) {
    const card = e.currentTarget;
    const currentInfoEl = cardInfosContainerEl.querySelector(".current--info");
    gsap.set(card, {
        "--current-card-rotation-offset": 0,
    });
    gsap.set(currentInfoEl, {
        rotateY: 0,
    });
}

function initCardEvents() {
    const currentCardEl = cardsContainerEl.querySelector(".current--card");
    currentCardEl.addEventListener("pointermove", updateCard);
    currentCardEl.addEventListener("pointerout", (e) => {
        resetCardTransforms(e);
    });
}

const currentCardEl = cards[1];
currentCardEl.addEventListener("pointermove", updateCard);
currentCardEl.addEventListener("pointerout", (e) => {
        resetCardTransforms(e); });


function removeCardEvents(card) {
    card.removeEventListener("pointermove", updateCard);
}

function init() {
    initializeCards(); // 初始化卡片显示
    let tl = gsap.timeline();

    tl.to(cardsContainerEl.children, {
        delay: 0.1,
        duration: 0.5,
        stagger: {
	    each:0.15,
            ease: "power4.inOut",
            from: "right",
            amount: 0.1,
        },
        "--card-translateY-offset": "0%",
    })
        .to(cardInfosContainerEl.querySelector(".current--info").querySelectorAll(".text"), {
        delay: 0.5,
        duration: 0.4,
        stagger: 0.1,
        opacity: 1,
        translateY: 0,
    })
        .to(
        [buttons.prev, buttons.next],
        {
            duration: 0.4,
            opacity: 1,
            pointerEvents: "all",
        },
        "-=0.4"
    );
}

const waitForImages = () => {
    const images = [...document.querySelectorAll("img")];
    const totalImages = images.length;
    let loadedImages = 0;
    const loaderEl = document.querySelector(".loader span");

    console.log("开始加载图片，总数:", totalImages); // 调试

    // 重置状态
    gsap.set(cardsContainerEl.children, {
        "--card-translateY-offset": "100vh",
    });
    gsap.set([buttons.prev, buttons.next], {
        pointerEvents: "none",
        opacity: "0",
    });

    // 添加超时回退（5秒后强制继续）
    const loadingTimeout = setTimeout(() => {
        console.warn("图片加载超时，强制继续");
        hideLoadingScreen();
    }, 5000);

    images.forEach((image) => {
        imagesLoaded(image, (instance) => {
            if (instance.isComplete) {
                onImageLoad();
            }
        }).on('fail', () => {
            console.warn("图片加载失败:", image.src);
            onImageLoad();
        });
    });

    function onImageLoad() {
        loadedImages++;
        console.log(`已加载 ${loadedImages}/${totalImages}`); // 调试
        
        let progress = loadedImages / totalImages;
        gsap.to(loaderEl, {
            duration: 0.5,
            scaleX: progress,
            backgroundColor: `hsl(${progress * 120}, 100%, 50%)`
        });

        if (loadedImages >= totalImages) {
            clearTimeout(loadingTimeout);
            hideLoadingScreen();
        }
    }

    function hideLoadingScreen() {
        console.log("所有图片加载完成，隐藏Loading界面");
        gsap.timeline()
            .to(".loading__wrapper", {
                duration: 0.8,
                opacity: 0,
                pointerEvents: "none"
            })
            .call(() => {
                console.log("执行init()");
                init(); // 确保初始化执行
            });
    }
};

// 确保DOM就绪后执行
if (document.readyState === 'complete') {
    waitForImages();
} else {
    window.addEventListener('load', waitForImages);
}