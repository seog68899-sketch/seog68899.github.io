// ==========================================================================
// Mock Recipes Database (자취생 간편 레시피 6종)
// ==========================================================================
const RECIPE_DATABASE = [
  {
    id: 1,
    name: "자취생 김치볶음밥",
    required: ["김치", "밥", "계란"],
    optional: ["스팸", "참치", "대파"],
    steps: [
      "팬에 기름을 두르고 송송 썬 김치를 볶아줍니다.",
      "밥 한 공기를 넣고 불을 줄인 채 김치 국물과 함께 골고루 섞어줍니다.",
      "기호에 따라 참치나 스팸을 넣고 마지막에 반숙 계란 프라이를 얹습니다."
    ]
  },
  {
    id: 2,
    name: "고소한 파/양파 계란말이",
    required: ["계란", "양파"],
    optional: ["대파", "당근", "소금"],
    steps: [
      "그릇에 계란 3~4개를 깨서 넣고 소금 한 꼬집과 함께 잘 풀어줍니다.",
      "양파와 대파를 아주 잘게 다져 계란물에 섞습니다.",
      "팬에 기름을 얇게 두르고 계란물을 조금씩 부어가며 돌돌 말아 익힙니다."
    ]
  },
  {
    id: 3,
    name: "보글보글 자취생 된장찌개",
    required: ["된장", "두부", "양파"],
    optional: ["호박", "고추", "버섯"],
    steps: [
      "냄비에 물을 붓고 된장 1.5스푼을 잘 풀어 한소끔 끓입니다.",
      "양파와 한입 크기로 썬 두부를 넣습니다.",
      "중불에서 재료가 익을 때까지 약 7~10분간 보글보글 끓여냅니다."
    ]
  },
  {
    id: 4,
    name: "초간단 간장 계란밥",
    required: ["밥", "계란", "간장"],
    optional: ["참기름", "깨", "버터"],
    steps: [
      "따뜻한 밥 위에 계란 프라이(반숙 추천)를 얹습니다.",
      "진간장 1스푼과 참기름 0.5스푼(혹은 버터 조각)을 넣어줍니다.",
      "노른자를 톡 터뜨려 고소하게 비벼 드세요."
    ]
  },
  {
    id: 5,
    name: "마늘 향 가득 마늘볶음밥",
    required: ["밥", "마늘"],
    optional: ["버터", "굴소스", "식용유"],
    steps: [
      "마늘을 편 썰거나 굵게 다져 준비합니다.",
      "팬에 식용유나 버터를 넉넉히 두르고 마늘을 노릇해질 때까지 약불에 볶아 마늘 기름을 냅니다.",
      "밥을 넣고 굴소스나 간장으로 간을 한 뒤 고슬고슬하게 볶아냅니다."
    ]
  },
  {
    id: 6,
    name: "매콤달콤 떡볶이 / 라볶이",
    required: ["라면", "고추장", "설탕"],
    optional: ["떡", "어묵", "대파"],
    steps: [
      "물 2컵 반에 고추장 2스푼, 설탕 1.5스푼을 풀어 양념장을 만듭니다.",
      "양념장이 끓으면 떡과 라면사리, 기호에 맞는 사리를 넣습니다.",
      "국물이 라면 면발에 잘 밸 때까지 졸여준 뒤 대파로 마무리합니다."
    ]
  }
];

// ==========================================================================
// Application State & Storage Controllers
// ==========================================================================
let currentUser = null;
let currentIngredients = [];
let currentFilter = "all";
let tempQuantity = 1;
let editTargetIngredientId = null;

// DOM Elements
const authSection = document.getElementById("auth-section");
const mainSection = document.getElementById("main-section");
const loginFormWrapper = document.getElementById("login-form-wrapper");
const signupFormWrapper = document.getElementById("signup-form-wrapper");

// Auth Inputs
const loginForm = document.getElementById("login-form");
const loginEmail = document.getElementById("login-email");
const loginPassword = document.getElementById("login-password");
const loginEmailError = document.getElementById("login-email-error");
const loginPasswordError = document.getElementById("login-password-error");
const loginMainError = document.getElementById("login-main-error");

const signupForm = document.getElementById("signup-form");
const signupEmail = document.getElementById("signup-email");
const signupPassword = document.getElementById("signup-password");
const signupPasswordConfirm = document.getElementById("signup-password-confirm");
const btnCheckDuplicate = document.getElementById("btn-check-duplicate");
const signupEmailStatus = document.getElementById("signup-email-status");
const signupEmailError = document.getElementById("signup-email-error");
const signupPasswordError = document.getElementById("signup-password-error");
const signupPasswordConfirmStatus = document.getElementById("signup-password-confirm-status");
const signupPasswordConfirmError = document.getElementById("signup-password-confirm-error");
const signupMainError = document.getElementById("signup-main-error");
const btnSignupSubmit = document.getElementById("btn-signup");

const goToSignupBtn = document.getElementById("go-to-signup");
const goToLoginBtn = document.getElementById("go-to-login");
const userDisplayName = document.getElementById("user-display-name");
const btnLogout = document.getElementById("btn-logout");

// Main Fridge Inputs
const ingredientForm = document.getElementById("ingredient-form");
const ingNameInput = document.getElementById("ing-name");
const ingLocationInput = document.getElementById("ing-location");
const ingQtyDisplay = document.getElementById("ing-qty-display");
const btnQtyMinus = document.getElementById("btn-qty-minus");
const btnQtyPlus = document.getElementById("btn-qty-plus");
const ingExpiryInput = document.getElementById("ing-expiry");

// List & Tabs & Recipes
const tabButtons = document.querySelectorAll(".tab-btn");
const ingredientsList = document.getElementById("ingredients-list");
const listEmptyState = document.getElementById("list-empty-state");
const recipesGrid = document.getElementById("recipes-grid");
const recipeEmptyState = document.getElementById("recipe-empty-state");
const btnRefreshRecipes = document.getElementById("btn-refresh-recipes");

// Summaries
const summarySafeCount = document.getElementById("summary-safe-count");
const summaryWarningCount = document.getElementById("summary-warning-count");
const summaryDangerCount = document.getElementById("summary-danger-count");

// Modal Elements
const editModal = document.getElementById("edit-modal");
const editIngName = document.getElementById("edit-ing-name");
const modalQtyDisplay = document.getElementById("modal-qty-display");
const btnModalMinus = document.getElementById("btn-modal-minus");
const btnModalPlus = document.getElementById("btn-modal-plus");
const btnCloseModal = document.getElementById("btn-close-modal");
const btnCancelEdit = document.getElementById("btn-cancel-edit");
const btnSaveEdit = document.getElementById("btn-save-edit");

// State for registration flow
let isEmailVerified = false; // email check duplicate pass status

// Set Date Input Default to Today
const todayStr = new Date().toISOString().split('T')[0];
ingExpiryInput.value = todayStr;
ingExpiryInput.min = todayStr;

// ==========================================================================
// Authentication System Logic
// ==========================================================================

// Helper functions for localStorage
function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

function saveUser(user) {
  const users = getUsers();
  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));
}

function checkUserExists(email) {
  const users = getUsers();
  return users.some(u => u.email.toLowerCase() === email.toLowerCase());
}

// Validation Utils
function validateEmailFormat(email) {
  if (!email || email.trim() === "") {
    return { valid: false, msg: "이메일을 입력해주세요." };
  }
  if (!email.includes("@")) {
    return { valid: false, msg: "올바른 이메일 형식(@ 포함)을 입력해 주세요." };
  }
  return { valid: true };
}

// Toggle Forms
goToSignupBtn.addEventListener("click", () => {
  loginFormWrapper.classList.remove("active");
  setTimeout(() => {
    signupFormWrapper.classList.add("active");
    resetSignupForm();
  }, 300);
});

goToLoginBtn.addEventListener("click", () => {
  signupFormWrapper.classList.remove("active");
  setTimeout(() => {
    loginFormWrapper.classList.add("active");
    resetLoginForm();
  }, 300);
});

function resetLoginForm() {
  loginForm.reset();
  loginEmailError.style.display = "none";
  loginPasswordError.style.display = "none";
  loginMainError.style.display = "none";
}

function resetSignupForm() {
  signupForm.reset();
  signupEmailStatus.style.display = "none";
  signupEmailError.style.display = "none";
  signupPasswordError.style.display = "none";
  signupPasswordConfirmStatus.style.display = "none";
  signupPasswordConfirmError.style.display = "none";
  signupMainError.style.display = "none";
  btnSignupSubmit.disabled = true;
  isEmailVerified = false;
}

// 1. Signup Fields Dynamic Events
signupEmail.addEventListener("input", () => {
  signupEmailStatus.style.display = "none";
  signupEmailError.style.display = "none";
  isEmailVerified = false;
  validateSignupFormState();
});

btnCheckDuplicate.addEventListener("click", () => {
  const emailVal = signupEmail.value.trim();
  const check = validateEmailFormat(emailVal);
  
  if (!check.valid) {
    signupEmailError.textContent = check.msg;
    signupEmailError.style.display = "block";
    signupEmailStatus.style.display = "none";
    isEmailVerified = false;
  } else {
    signupEmailError.style.display = "none";
    if (checkUserExists(emailVal)) {
      signupEmailError.textContent = "이미 가입된 이메일 주소입니다.";
      signupEmailError.style.display = "block";
      signupEmailStatus.style.display = "none";
      isEmailVerified = false;
    } else {
      signupEmailStatus.textContent = "사용 가능한 이메일입니다.";
      signupEmailStatus.style.display = "block";
      signupEmailError.style.display = "none";
      isEmailVerified = true;
    }
  }
  validateSignupFormState();
});

// Live password match & validation
function checkPasswordMatch() {
  const passwordVal = signupPassword.value;
  const confirmVal = signupPasswordConfirm.value;
  
  // Validation for password length
  if (passwordVal.length > 0 && passwordVal.length < 6) {
    signupPasswordError.textContent = "비밀번호는 6자리 이상이어야 합니다.";
    signupPasswordError.style.display = "block";
  } else {
    signupPasswordError.style.display = "none";
  }

  if (confirmVal === "") {
    signupPasswordConfirmStatus.style.display = "none";
    signupPasswordConfirmError.style.display = "none";
    return false;
  }

  if (passwordVal === confirmVal) {
    signupPasswordConfirmStatus.textContent = "비밀번호가 일치합니다.";
    signupPasswordConfirmStatus.style.display = "block";
    signupPasswordConfirmError.style.display = "none";
    return true;
  } else {
    signupPasswordConfirmError.textContent = "비밀번호가 일치하지 않습니다.";
    signupPasswordConfirmError.style.display = "block";
    signupPasswordConfirmStatus.style.display = "none";
    return false;
  }
}

signupPassword.addEventListener("input", () => {
  checkPasswordMatch();
  validateSignupFormState();
});

signupPasswordConfirm.addEventListener("input", () => {
  checkPasswordMatch();
  validateSignupFormState();
});

function validateSignupFormState() {
  const isPasswordOk = signupPassword.value.length >= 6 && signupPassword.value === signupPasswordConfirm.value;
  if (isEmailVerified && isPasswordOk) {
    btnSignupSubmit.disabled = false;
  } else {
    btnSignupSubmit.disabled = true;
  }
}

// Signup Submit
signupForm.addEventListener("submit", (e) => {
  e.preventDefault();
  
  const emailVal = signupEmail.value.trim();
  const passwordVal = signupPassword.value;

  if (!isEmailVerified) {
    signupMainError.textContent = "이메일 중복 확인을 진행해 주세요.";
    signupMainError.style.display = "block";
    return;
  }

  if (passwordVal.length < 6) {
    signupPasswordError.textContent = "비밀번호는 6자리 이상이어야 합니다.";
    signupPasswordError.style.display = "block";
    return;
  }

  // Create User
  const newUser = {
    id: 'user_' + Date.now(),
    email: emailVal,
    password: passwordVal // Simple text storage for demo purposes
  };

  saveUser(newUser);
  alert("회원가입이 완료되었습니다! 로그인해 주세요.");
  
  // Go to login form
  signupFormWrapper.classList.remove("active");
  setTimeout(() => {
    loginFormWrapper.classList.add("active");
    resetLoginForm();
    loginEmail.value = emailVal; // Auto fill email
  }, 300);
});

// Login Submit
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  
  const emailVal = loginEmail.value.trim();
  const passwordVal = loginPassword.value;
  
  loginEmailError.style.display = "none";
  loginPasswordError.style.display = "none";
  loginMainError.style.display = "none";

  let hasError = false;

  const emailCheck = validateEmailFormat(emailVal);
  if (!emailCheck.valid) {
    loginEmailError.textContent = emailCheck.msg;
    loginEmailError.style.display = "block";
    hasError = true;
  }

  if (passwordVal.trim() === "") {
    loginPasswordError.textContent = "비밀번호를 입력해주세요.";
    loginPasswordError.style.display = "block";
    hasError = true;
  }

  if (hasError) return;

  const users = getUsers();
  const user = users.find(u => u.email.toLowerCase() === emailVal.toLowerCase() && u.password === passwordVal);

  if (user) {
    // Session Login
    currentUser = user;
    localStorage.setItem("session_user", JSON.stringify(user));
    
    // UI 전환
    loginSuccessRedirect();
  } else {
    loginMainError.textContent = "아이디 또는 비밀번호가 일치하지 않습니다.";
    loginMainError.style.display = "block";
  }
});

function loginSuccessRedirect() {
  userDisplayName.textContent = `${currentUser.email.split('@')[0]}님`;
  
  // Transition
  authSection.classList.remove("active");
  setTimeout(() => {
    mainSection.classList.add("active");
    loadIngredients();
    renderAll();
  }, 350);
}

// Logout Action
btnLogout.addEventListener("click", () => {
  if (confirm("로그아웃 하시겠습니까?")) {
    currentUser = null;
    localStorage.removeItem("session_user");
    currentIngredients = [];
    
    mainSection.classList.remove("active");
    setTimeout(() => {
      authSection.classList.add("active");
      loginFormWrapper.classList.add("active");
      signupFormWrapper.classList.remove("active");
      resetLoginForm();
    }, 350);
  }
});

// Auto Login check on load
window.addEventListener("DOMContentLoaded", () => {
  const sessionUser = localStorage.getItem("session_user");
  if (sessionUser) {
    currentUser = JSON.parse(sessionUser);
    authSection.classList.remove("active");
    mainSection.classList.add("active");
    userDisplayName.textContent = `${currentUser.email.split('@')[0]}님`;
    loadIngredients();
    renderAll();
  } else {
    authSection.classList.add("active");
  }
});

// ==========================================================================
// Ingredients Management (CRUD & D-Day Logic)
// ==========================================================================

function getIngredientsKey() {
  return `ingredients_${currentUser.id}`;
}

function loadIngredients() {
  currentIngredients = JSON.parse(localStorage.getItem(getIngredientsKey())) || [];
}

function saveIngredients() {
  localStorage.setItem(getIngredientsKey(), JSON.stringify(currentIngredients));
}

// Quantity Counter logic for new item
let newItemQty = 1;
btnQtyMinus.addEventListener("click", () => {
  if (newItemQty > 1) {
    newItemQty--;
    ingQtyDisplay.textContent = newItemQty;
  }
});
btnQtyPlus.addEventListener("click", () => {
  newItemQty++;
  ingQtyDisplay.textContent = newItemQty;
});

// Add Ingredient Submit
ingredientForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const nameVal = ingNameInput.value.trim();
  const locationVal = ingLocationInput.value;
  const expiryVal = ingExpiryInput.value;

  if (nameVal === "") {
    alert("식재료 이름을 입력해주세요.");
    ingNameInput.focus();
    return;
  }

  if (expiryVal === "") {
    alert("소비기한을 입력해주세요.");
    return;
  }

  const newIngredient = {
    id: 'ing_' + Date.now(),
    name: nameVal,
    location: locationVal,
    quantity: newItemQty,
    expiryDate: expiryVal,
    createdAt: new Date().toISOString()
  };

  currentIngredients.push(newIngredient);
  saveIngredients();
  
  // Form reset to default
  ingredientForm.reset();
  newItemQty = 1;
  ingQtyDisplay.textContent = newItemQty;
  ingExpiryInput.value = todayStr;

  renderAll();
});

// Calculate D-Day
function calculateDDay(expiryDateStr) {
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Reset to midnight

  const expiry = new Date(expiryDateStr);
  expiry.setHours(0, 0, 0, 0); // Reset to midnight

  const timeDiff = expiry.getTime() - today.getTime();
  const dayDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
  return dayDiff;
}

// Delete Ingredient
function deleteIngredient(id) {
  if (confirm("정말 드셨나요? 해당 식재료를 냉장고에서 제거합니다.")) {
    currentIngredients = currentIngredients.filter(item => item.id !== id);
    saveIngredients();
    renderAll();
  }
}

// Modal Edit Controllers
function openEditModal(id, currentName, currentQty) {
  editTargetIngredientId = id;
  editIngName.textContent = currentName;
  tempQuantity = currentQty;
  modalQtyDisplay.textContent = tempQuantity;
  editModal.classList.add("active");
}

function closeEditModal() {
  editModal.classList.remove("active");
  editTargetIngredientId = null;
}

btnModalMinus.addEventListener("click", () => {
  if (tempQuantity > 1) {
    tempQuantity--;
    modalQtyDisplay.textContent = tempQuantity;
  }
});

btnModalPlus.addEventListener("click", () => {
  tempQuantity++;
  modalQtyDisplay.textContent = tempQuantity;
});

btnCloseModal.addEventListener("click", closeEditModal);
btnCancelEdit.addEventListener("click", closeEditModal);

btnSaveEdit.addEventListener("click", () => {
  if (editTargetIngredientId) {
    const itemIndex = currentIngredients.findIndex(item => item.id === editTargetIngredientId);
    if (itemIndex !== -1) {
      currentIngredients[itemIndex].quantity = tempQuantity;
      saveIngredients();
      renderAll();
    }
  }
  closeEditModal();
});

// ==========================================================================
// Rendering & Tab Filtering & Stats Summary & Recipes Matches
// ==========================================================================

// Handle Tab Filtering click
tabButtons.forEach(btn => {
  btn.addEventListener("click", (e) => {
    tabButtons.forEach(b => b.classList.remove("active"));
    e.target.classList.add("active");
    currentFilter = e.target.getAttribute("data-tab");
    renderIngredientsList();
  });
});

function updateSummaryStats() {
  let safeCount = 0;
  let warningCount = 0;
  let dangerCount = 0;

  currentIngredients.forEach(item => {
    const dDay = calculateDDay(item.expiryDate);
    if (dDay >= 4) {
      safeCount++;
    } else if (dDay >= 1 && dDay <= 3) {
      warningCount++;
    } else {
      dangerCount++;
    }
  });

  summarySafeCount.textContent = safeCount;
  summaryWarningCount.textContent = warningCount;
  summaryDangerCount.textContent = dangerCount;
}

function renderIngredientsList() {
  // Sort ingredients: Ascending order by D-day (soonest first)
  const sortedIngredients = [...currentIngredients].sort((a, b) => {
    const dDayA = calculateDDay(a.expiryDate);
    const dDayB = calculateDDay(b.expiryDate);
    return dDayA - dDayB;
  });

  // Filter ingredients by storage location
  const filteredIngredients = sortedIngredients.filter(item => {
    if (currentFilter === "all") return true;
    return item.location === currentFilter;
  });

  // Clear list
  ingredientsList.innerHTML = "";

  if (filteredIngredients.length === 0) {
    listEmptyState.style.display = "flex";
  } else {
    listEmptyState.style.display = "none";
    
    filteredIngredients.forEach(item => {
      const dDay = calculateDDay(item.expiryDate);
      
      let dDayText = "";
      let dDayClass = "";
      
      if (dDay > 0) {
        dDayText = `D-${dDay}`;
        dDayClass = dDay >= 4 ? "safe" : "warning";
      } else if (dDay === 0) {
        dDayText = "D-Day";
        dDayClass = "danger";
      } else {
        dDayText = `폐기 (D+${Math.abs(dDay)})`;
        dDayClass = "danger";
      }

      // Location Icon & class mapping
      let locIcon = "fa-snowflake";
      let locLabel = "냉장";
      if (item.location === "freezer") {
        locIcon = "fa-icicles";
        locLabel = "냉동";
      } else if (item.location === "room") {
        locIcon = "fa-sun";
        locLabel = "실온";
      }

      const li = document.createElement("li");
      li.className = "ingredient-item";
      li.innerHTML = `
        <div class="ing-main-info">
          <div class="ing-badge ${item.location}" title="${locLabel}">
            <i class="fa-solid ${locIcon}"></i>
          </div>
          <div class="ing-details">
            <div class="ing-name-row">
              <span class="ing-name">${escapeHTML(item.name)}</span>
              <span class="ing-qty">${item.quantity}개</span>
            </div>
            <span class="ing-expiry-date">소비기한: ${item.expiryDate}</span>
          </div>
        </div>
        <div class="ing-actions-wrapper">
          <span class="d-day-tag ${dDayClass}">${dDayText}</span>
          <div class="ing-control-btns">
            <button class="btn btn-icon btn-action-edit" onclick="event.stopPropagation(); openEditModal('${item.id}', '${escapeHTML(item.name)}', ${item.quantity})" title="수량 수정">
              <i class="fa-solid fa-pen-to-square"></i>
            </button>
            <button class="btn btn-icon btn-action-delete" onclick="event.stopPropagation(); deleteIngredient('${item.id}')" title="다 먹었어요">
              <i class="fa-solid fa-check"></i>
            </button>
          </div>
        </div>
      `;
      ingredientsList.appendChild(li);
    });
  }
}

// Recommended Recipe Matching Engine
function renderRecommendedRecipes() {
  recipesGrid.innerHTML = "";

  if (currentIngredients.length === 0) {
    recipeEmptyState.style.display = "flex";
    return;
  }

  // Get lowercase base names of existing ingredients
  const ownedIngredients = currentIngredients.map(item => item.name.trim().toLowerCase());
  const recipeMatches = [];

  RECIPE_DATABASE.forEach(recipe => {
    // Find matching ingredients
    const matched = recipe.required.filter(req => 
      ownedIngredients.some(owned => owned.includes(req.toLowerCase()) || req.toLowerCase().includes(owned))
    );

    // Calculate match rate based on required ingredients
    const matchRate = Math.round((matched.length / recipe.required.length) * 100);

    // Filter: Show recipes with at least 1 matching required ingredient
    if (matchRate > 0) {
      const missing = recipe.required.filter(req => !matched.includes(req));
      recipeMatches.push({
        recipe,
        matched,
        missing,
        matchRate
      });
    }
  });

  // Sort: High match rate first
  recipeMatches.sort((a, b) => b.matchRate - a.matchRate);

  if (recipeMatches.length === 0) {
    recipeEmptyState.style.display = "flex";
  } else {
    recipeEmptyState.style.display = "none";

    recipeMatches.forEach(item => {
      const isPerfect = item.matchRate === 100;
      
      const card = document.createElement("div");
      card.className = "recipe-card";
      
      const stepsListHtml = item.recipe.steps.map(step => `<li>${escapeHTML(step)}</li>`).join('');

      card.innerHTML = `
        <div class="recipe-header-row">
          <h3 class="recipe-title">${escapeHTML(item.recipe.name)}</h3>
          <span class="match-rate ${isPerfect ? 'perfect' : ''}">
            ${isPerfect ? '완벽 매칭!' : `재료 ${item.matchRate}% 보유`}
          </span>
        </div>
        <div class="recipe-ingredients-info">
          <p class="matching-ings">
            <i class="fa-solid fa-circle-check"></i> 보유 재료: ${item.matched.join(", ")}
          </p>
          ${item.missing.length > 0 ? `
            <p class="missing-ings">
              <i class="fa-solid fa-circle-xmark"></i> 부족한 재료: <span style="color: var(--danger-color); font-weight: 500;">${item.missing.join(", ")}</span>
            </p>
          ` : `
            <p class="missing-ings" style="color: var(--safe-color); font-weight: 600;">
              <i class="fa-solid fa-sparkles"></i> 필요한 재료가 모두 있어요!
            </p>
          `}
        </div>
        <ul class="recipe-steps">
          <span style="font-weight: 600; color: var(--text-main); margin-bottom: 4px;">조리 방법:</span>
          ${stepsListHtml}
        </ul>
      `;
      recipesGrid.appendChild(card);
    });
  }
}

// Refresh Recipe Trigger
btnRefreshRecipes.addEventListener("click", () => {
  renderRecommendedRecipes();
});

// Render Coordinator
function renderAll() {
  updateSummaryStats();
  renderIngredientsList();
  renderRecommendedRecipes();
}

// Helper to escape HTML to prevent XSS
function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}
