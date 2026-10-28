interface ITaskSerialized {
  id: string;
  title: string;
  isCompleted: boolean;
}

type FilterType = 'all' | 'active' | 'completed';

function generateId(): string {
  return 'task-' + Date.now().toString(36) + '-' + Math.random().toString(36).substring(2, 7);
}

// ==========================================
// 1. Model Class: Task (Encapsulation)
// ==========================================
class Task {
  #id: string;
  #title: string;
  #isCompleted: boolean;

  constructor(title: string, id: string = generateId(), isCompleted: boolean = false) {
    this.#id = id;
    this.#title = title.trim();
    this.#isCompleted = Boolean(isCompleted);
  }

  get id(): string {
    return this.#id;
  }

  get title(): string {
    return this.#title;
  }

  set title(newTitle: string) {
    const trimmed = newTitle.trim();
    if (trimmed.length > 0) {
      this.#title = trimmed;
    }
  }

  get isCompleted(): boolean {
    return this.#isCompleted;
  }

  toggleCompletion(): void {
    this.#isCompleted = !this.#isCompleted;
  }

  // Serialize for storage
  toJSON(): ITaskSerialized {
    return {
      id: this.#id,
      title: this.#title,
      isCompleted: this.#isCompleted
    };
  }
}

// ==========================================
// 2. Manager Class: TaskManager (Business Logic & State)
// ==========================================
class TaskManager {
  #tasks: Task[] = [];
  #currentFilter: FilterType = 'all';

  constructor() {
    this.#loadFromStorage();
  }

  #loadFromStorage(): void {
    try {
      const stored = localStorage.getItem('todo_app_tasks');
      if (stored) {
        const rawTasks: ITaskSerialized[] = JSON.parse(stored);
        if (Array.isArray(rawTasks) && rawTasks.length > 0) {
          this.#tasks = rawTasks.map(item => new Task(item.title, item.id, item.isCompleted));
          return;
        }
      }
    } catch (e) {
      console.warn('Storage load failed, initializing default tasks:', e);
    }

    // Default initial tasks
    this.#tasks = [
      new Task('See Lecture'),
      new Task('Solve assignment')
    ];
    this.#saveToStorage();
  }

  #saveToStorage(): void {
    try {
      const serializable = this.#tasks.map(task => task.toJSON());
      localStorage.setItem('todo_app_tasks', JSON.stringify(serializable));
    } catch (e) {
      console.warn('Storage save failed:', e);
    }
  }

  addTask(title: string): Task | null {
    if (!title || !title.trim()) return null;
    const newTask = new Task(title);
    this.#tasks.push(newTask);
    this.#saveToStorage();
    return newTask;
  }

  removeTaskById(id: string): void {
    this.#tasks = this.#tasks.filter(task => task.id !== id);
    this.#saveToStorage();
  }

  toggleTaskStatus(id: string): void {
    const task = this.findTaskById(id);
    if (task) {
      task.toggleCompletion();
      this.#saveToStorage();
    }
  }

  updateTaskTitle(id: string, newTitle: string): boolean {
    const task = this.findTaskById(id);
    if (task && newTitle.trim().length > 0) {
      task.title = newTitle;
      this.#saveToStorage();
      return true;
    }
    return false;
  }

  setFilter(filter: string): void {
    if (filter === 'all' || filter === 'active' || filter === 'completed') {
      this.#currentFilter = filter;
    }
  }

  getFilter(): FilterType {
    return this.#currentFilter;
  }

  getFilteredTasks(): Task[] {
    switch (this.#currentFilter) {
      case 'active':
        return this.#tasks.filter(task => !task.isCompleted);
      case 'completed':
        return this.#tasks.filter(task => task.isCompleted);
      case 'all':
      default:
        return [...this.#tasks];
    }
  }

  getActiveTaskCount(): number {
    return this.#tasks.filter(task => !task.isCompleted).length;
  }

  clearCompletedTasks(): void {
    this.#tasks = this.#tasks.filter(task => !task.isCompleted);
    this.#saveToStorage();
  }

  clearAllTasks(): void {
    this.#tasks = [];
    this.#saveToStorage();
  }

  findTaskById(id: string): Task | undefined {
    return this.#tasks.find(task => task.id === id);
  }
}

// ==========================================
// 3. UI Controller Class: TodoAppUI (View & Event Delegation)
// ==========================================
class TodoAppUI {
  #taskManager: TaskManager;

  // DOM Elements
  #form!: HTMLFormElement;
  #input!: HTMLInputElement;
  #listElement!: HTMLUListElement;
  #countElement!: HTMLSpanElement;
  #filterContainer!: HTMLDivElement;
  #clearCompletedBtn!: HTMLButtonElement;
  #clearAllBtn!: HTMLButtonElement;

  constructor(taskManager: TaskManager) {
    this.#taskManager = taskManager;
    this.#bindDOMElements();
    this.#attachEventListeners();
    this.render();
  }

  #bindDOMElements(): void {
    this.#form = document.getElementById('todo-form') as HTMLFormElement;
    this.#input = document.getElementById('todo-input') as HTMLInputElement;
    this.#listElement = document.getElementById('todo-list') as HTMLUListElement;
    this.#countElement = document.getElementById('items-left-count') as HTMLSpanElement;
    this.#filterContainer = document.getElementById('filter-container') as HTMLDivElement;
    this.#clearCompletedBtn = document.getElementById('clear-completed-btn') as HTMLButtonElement;
    this.#clearAllBtn = document.getElementById('clear-all-btn') as HTMLButtonElement;
  }

  #attachEventListeners(): void {
    // Form submit (Add task)
    this.#form.addEventListener('submit', (e: SubmitEvent) => this.#handleAddTask(e));

    // Filter button clicks with safe target resolution
    this.#filterContainer.addEventListener('click', (e: MouseEvent) => {
      const target = e.target as Element | null;
      const btn = target?.closest('.filter-btn') as HTMLButtonElement | null;
      if (btn?.dataset.filter) {
        this.#handleFilterChange(btn.dataset.filter);
      }
    });

    // Clear buttons
    this.#clearCompletedBtn.addEventListener('click', () => this.#handleClearCompleted());
    this.#clearAllBtn.addEventListener('click', () => this.#handleClearAll());
  }

  #handleAddTask(event: SubmitEvent): void {
    event.preventDefault();
    const title = this.#input.value;
    if (this.#taskManager.addTask(title)) {
      this.#input.value = '';
      this.render();
    }
  }

  #handleToggleTask(id: string): void {
    this.#taskManager.toggleTaskStatus(id);
    this.render();
  }

  #handleDeleteTask(id: string): void {
    this.#taskManager.removeTaskById(id);
    this.render();
  }

  #handleFilterChange(filter: string): void {
    this.#taskManager.setFilter(filter);
    this.render();
  }

  #handleClearCompleted(): void {
    this.#taskManager.clearCompletedTasks();
    this.render();
  }

  #handleClearAll(): void {
    this.#taskManager.clearAllTasks();
    this.render();
  }

  #startInlineEdit(task: Task, textSpanElement: HTMLSpanElement): void {
    const currentTitle = task.title;
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'inline-edit-input';
    input.value = currentTitle;

    let isSaved = false;

    const commitEdit = () => {
      if (isSaved) return;
      isSaved = true;
      const newTitle = input.value.trim();
      if (newTitle.length > 0) {
        this.#taskManager.updateTaskTitle(task.id, newTitle);
      } else {
        // Remove task if edited to empty string
        this.#taskManager.removeTaskById(task.id);
      }
      this.render();
    };

    const cancelEdit = () => {
      if (isSaved) return;
      isSaved = true;
      this.render();
    };

    input.addEventListener('keydown', (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        commitEdit();
      } else if (e.key === 'Escape') {
        cancelEdit();
      }
    });

    input.addEventListener('blur', () => commitEdit());

    textSpanElement.replaceWith(input);
    input.focus();
    input.select();
  }

  #updateFilterButtonsUI(): void {
    const currentFilter = this.#taskManager.getFilter();
    const buttons = this.#filterContainer.querySelectorAll<HTMLButtonElement>('.filter-btn');

    buttons.forEach(btn => {
      if (btn.dataset.filter === currentFilter) {
        btn.className = 'filter-btn px-3 py-1 rounded-full font-semibold transition-all bg-blue-50 text-blue-600';
      } else {
        btn.className = 'filter-btn px-3 py-1 rounded-full font-medium transition-all text-slate-500 hover:text-slate-800';
      }
    });
  }

  render(): void {
    // Clear list container
    this.#listElement.innerHTML = '';
    const tasks = this.#taskManager.getFilteredTasks();

    if (tasks.length === 0) {
      const emptyLi = document.createElement('li');
      emptyLi.className = 'py-8 text-center text-slate-400 text-sm italic';
      emptyLi.textContent = 'No tasks found';
      this.#listElement.appendChild(emptyLi);
    } else {
      tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `todo-item flex items-center justify-between py-3.5 px-1 group ${task.isCompleted ? 'completed' : ''}`;

        // Left side wrapper (Checkbox + Text)
        const leftDiv = document.createElement('div');
        leftDiv.className = 'flex items-center gap-3.5 flex-1 min-w-0 pr-3';

        // Custom Checkbox button
        const checkbox = document.createElement('button');
        checkbox.type = 'button';
        checkbox.className = `custom-checkbox ${task.isCompleted ? 'checked' : ''}`;
        checkbox.setAttribute('aria-label', `Mark task "${task.title}" as ${task.isCompleted ? 'incomplete' : 'complete'}`);
        checkbox.addEventListener('click', () => this.#handleToggleTask(task.id));

        // Task text span
        const titleSpan = document.createElement('span');
        titleSpan.className = `text-sm font-medium transition-all cursor-pointer truncate ${task.isCompleted ? 'line-through text-slate-400' : 'text-slate-700'
          }`;
        titleSpan.textContent = task.title;

        // Double click to trigger inline editing
        titleSpan.addEventListener('dblclick', () => this.#startInlineEdit(task, titleSpan));

        leftDiv.appendChild(checkbox);
        leftDiv.appendChild(titleSpan);

        // Right side Trash icon delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'delete-btn opacity-60 md:opacity-0 hover:opacity-100 text-slate-400 hover:text-red-500 transition-all p-1 rounded-md';
        deleteBtn.setAttribute('aria-label', `Delete task "${task.title}"`);
        deleteBtn.innerHTML = `
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>`;
        deleteBtn.addEventListener('click', () => this.#handleDeleteTask(task.id));

        li.appendChild(leftDiv);
        li.appendChild(deleteBtn);

        this.#listElement.appendChild(li);
      });
    }

    // Update active task count display
    const activeCount = this.#taskManager.getActiveTaskCount();
    this.#countElement.textContent = `${activeCount} item${activeCount === 1 ? '' : 's'} left`;

    // Update active filter pill highlight
    this.#updateFilterButtonsUI();
  }
}

// ==========================================
// Bootstrapping the Application
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const manager = new TaskManager();
  new TodoAppUI(manager);
});
