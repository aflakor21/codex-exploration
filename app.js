const form = document.getElementById('workout-form');
const workoutList = document.getElementById('workout-list');
const summary = document.getElementById('summary');
const template = document.getElementById('workout-item-template');

const STORAGE_KEY = 'workout-routine-v1';
let workouts = loadWorkouts();

render();

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const newWorkout = {
    id: crypto.randomUUID(),
    name: data.get('name').toString().trim(),
    day: data.get('day').toString(),
    duration: Number(data.get('duration')),
    notes: data.get('notes').toString().trim(),
    completed: false,
  };

  workouts.push(newWorkout);
  saveWorkouts();
  render();
  form.reset();
  document.getElementById('day').value = 'Monday';
  document.getElementById('duration').value = '30';
});

function render() {
  workoutList.innerHTML = '';

  if (workouts.length === 0) {
    const empty = document.createElement('li');
    empty.className = 'empty-state';
    empty.textContent = 'No workouts yet. Add your first routine above.';
    workoutList.appendChild(empty);
  } else {
    workouts.forEach((workout) => {
      const item = template.content.firstElementChild.cloneNode(true);
      const title = item.querySelector('h3');
      const meta = item.querySelector('.meta');
      const notes = item.querySelector('.notes');
      const checkbox = item.querySelector('input[type="checkbox"]');
      const removeButton = item.querySelector('button');

      title.textContent = workout.name;
      meta.textContent = `${workout.day} • ${workout.duration} min`;
      notes.textContent = workout.notes || 'No notes added.';
      checkbox.checked = workout.completed;

      if (workout.completed) {
        item.classList.add('completed');
      }

      checkbox.addEventListener('change', () => toggleCompleted(workout.id));
      removeButton.addEventListener('click', () => removeWorkout(workout.id));

      workoutList.appendChild(item);
    });
  }

  const done = workouts.filter((workout) => workout.completed).length;
  summary.textContent = `${done}/${workouts.length} completed`;
}

function toggleCompleted(id) {
  workouts = workouts.map((workout) =>
    workout.id === id ? { ...workout, completed: !workout.completed } : workout
  );
  saveWorkouts();
  render();
}

function removeWorkout(id) {
  workouts = workouts.filter((workout) => workout.id !== id);
  saveWorkouts();
  render();
}

function saveWorkouts() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(workouts));
}

function loadWorkouts() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    return [];
  }

  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
