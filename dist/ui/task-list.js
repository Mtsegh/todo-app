import { button, element } from "./element.js";
const VIEW_LABELS = {
    list: "List",
    board: "Board",
    calendar: "Calendar",
    today: "Today",
    upcoming: "Upcoming",
};
export function renderTaskList(options) {
    const { tasks, activeView, onHome, onCreate, onChangeView } = options;
    const root = element("section", { className: "page page--tasks" });
    const create = button("New task", "nav-btn");
    create.addEventListener("click", onCreate);
    const header = element("div", { className: "page-heading" }, element("div", {}, element("span", { className: "eyebrow", text: "Task database" }), element("h1", { text: viewTitle(activeView) })), create);
    const tabs = element("div", { className: "task-view-tabs", attributes: { role: "tablist", "aria-label": "Task views" } });
    Object.keys(VIEW_LABELS).forEach((view) => {
        const tab = button(VIEW_LABELS[view], view === activeView ? "task-view-tab task-view-tab--active" : "task-view-tab");
        tab.setAttribute("role", "tab");
        tab.setAttribute("aria-selected", String(view === activeView));
        tab.addEventListener("click", () => onChangeView(view));
        tabs.append(tab);
    });
    root.append(header, tabs, renderView(tasks, options), element("div", { className: "page-actions" }, backButton(onHome)));
    return root;
}
function renderView(tasks, options) {
    switch (options.activeView) {
        case "board": return renderBoard(tasks, options.onView);
        case "calendar": return renderCalendar(tasks, options.calendarMonth, options.onView, options.onChangeMonth);
        case "today": return renderList(filterByDate(tasks, today()), options.onView, "Nothing is due today.");
        case "upcoming": return renderList(tasks.filter((task) => task.dueDate > today()), options.onView, "No upcoming tasks with a due date.");
        case "list": return renderList(tasks, options.onView, "Create your first task to get started.");
    }
}
function renderList(tasks, onView, emptyText) {
    const list = element("ul", { id: "task-box", className: "task-box" });
    if (tasks.length === 0) {
        list.append(element("li", { className: "empty-state" }, element("span", { className: "empty-state__icon", text: "✓" }), element("strong", { text: "Nothing here yet" }), element("span", { text: emptyText })));
    }
    else {
        tasks.forEach((task) => list.append(taskRow(task, onView)));
    }
    return list;
}
function taskRow(task, onView) {
    const view = button("Open", "view");
    view.addEventListener("click", () => onView(task.id));
    return element("li", { className: "task-list" }, element("div", { className: "task-list__copy" }, element("span", { className: "title", text: task.title }), element("span", { className: "task-list__meta", text: task.project || (task.dueDate ? `Due ${task.dueDate}` : "No project") })), element("span", { className: `priority priority--${task.priority.toLowerCase()}`, text: task.priority }), element("span", { className: `status status--${task.status.toLowerCase()}`, text: task.status }), view);
}
function renderBoard(tasks, onView) {
    const board = element("div", { className: "task-board" });
    ["Pending", "Completed"].forEach((status) => {
        const column = element("section", { className: "task-board__column" });
        const matching = tasks.filter((task) => task.status === status);
        const cards = element("div", { className: "task-board__cards" });
        if (matching.length === 0)
            cards.append(element("p", { className: "board-empty", text: "No tasks" }));
        else
            matching.forEach((task) => cards.append(boardCard(task, onView)));
        column.append(element("div", { className: "task-board__header" }, element("span", { className: `status status--${status.toLowerCase()}`, text: status }), element("span", { text: String(matching.length) })), cards);
        board.append(column);
    });
    return board;
}
function boardCard(task, onView) {
    const card = button("", "task-board-card");
    card.append(element("strong", { text: task.title }), element("span", { text: task.project || "No project" }), element("div", { className: "task-board-card__footer" }, element("span", { className: `priority priority--${task.priority.toLowerCase()}`, text: task.priority }), element("span", { text: task.dueDate || "No due date" })));
    card.addEventListener("click", () => onView(task.id));
    return card;
}
function renderCalendar(tasks, month, onView, onChangeMonth) {
    const [year, monthNumber] = month.split("-").map(Number);
    const firstDay = new Date(year !== null && year !== void 0 ? year : 0, (monthNumber !== null && monthNumber !== void 0 ? monthNumber : 1) - 1, 1);
    const daysInMonth = new Date(firstDay.getFullYear(), firstDay.getMonth() + 1, 0).getDate();
    const calendar = element("div", { className: "task-calendar" });
    const previous = button("‹", "calendar-change");
    previous.setAttribute("aria-label", "Previous month");
    previous.addEventListener("click", () => onChangeMonth(shiftMonth(month, -1)));
    const next = button("›", "calendar-change");
    next.setAttribute("aria-label", "Next month");
    next.addEventListener("click", () => onChangeMonth(shiftMonth(month, 1)));
    calendar.append(element("div", { className: "calendar-toolbar" }, previous, element("strong", { text: new Intl.DateTimeFormat(undefined, { month: "long", year: "numeric" }).format(firstDay) }), next));
    ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].forEach((day) => calendar.append(element("div", { className: "calendar-weekday", text: day })));
    for (let index = 0; index < firstDay.getDay() + daysInMonth; index += 1) {
        if (index < firstDay.getDay()) {
            calendar.append(element("div", { className: "calendar-day calendar-day--blank" }));
            continue;
        }
        const day = index - firstDay.getDay() + 1;
        const date = `${month}-${twoDigits(day)}`;
        const cell = element("div", { className: "calendar-day" }, element("span", { className: "calendar-day__number", text: String(day) }));
        filterByDate(tasks, date).forEach((task) => {
            const item = button(task.title, "calendar-task");
            item.addEventListener("click", () => onView(task.id));
            cell.append(item);
        });
        calendar.append(cell);
    }
    return calendar;
}
function backButton(onHome) {
    const back = button("Home", "task-btn");
    back.addEventListener("click", onHome);
    return back;
}
function filterByDate(tasks, date) {
    return tasks.filter((task) => task.dueDate === date);
}
function today() {
    const current = new Date();
    return `${current.getFullYear()}-${twoDigits(current.getMonth() + 1)}-${twoDigits(current.getDate())}`;
}
function shiftMonth(month, offset) {
    const [year, number] = month.split("-").map(Number);
    const date = new Date(year !== null && year !== void 0 ? year : 0, (number !== null && number !== void 0 ? number : 1) - 1 + offset, 1);
    return `${date.getFullYear()}-${twoDigits(date.getMonth() + 1)}`;
}
function viewTitle(view) {
    return view === "today" ? "Today" : view === "upcoming" ? "Upcoming" : "My tasks";
}
function twoDigits(value) {
    return value < 10 ? `0${value}` : String(value);
}
