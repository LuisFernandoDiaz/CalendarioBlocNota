import { CommonModule, NgForOf } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [NgForOf, CommonModule],
  templateUrl: './calendar.component.html',
  styleUrl: './calendar.component.css'
})
export class CalendarComponent {

  currentMonth = new Date().getMonth();
  currentYear = new Date().getFullYear();
  today = new Date().getDate();
  selectedDay: number | null = null;
  daysMatrix: number[][] = [];
  notes: { [key: string]: string } = {}; // Para guardar notas por fecha
  showNotePanel = false;

  ngOnInit() {
    this.generateCalendar();
    this.selectedDay = this.today; // Día actual seleccionado al iniciar
  }

  get currentMonthName(): string {
    const months = [
      'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
      'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];
    return months[this.currentMonth];
  }

  getDateKey(day: number): string {
    return `${this.currentYear}-${this.currentMonth + 1}-${day}`;
  }

  previousMonth() {
    if (this.currentMonth === 0) {
      this.currentMonth = 11;
      this.currentYear--;
    } else {
      this.currentMonth--;
    }
    this.generateCalendar();
  }

  nextMonth() {
    if (this.currentMonth === 11) {
      this.currentMonth = 0;
      this.currentYear++;
    } else {
      this.currentMonth++;
    }
    this.generateCalendar();
  }

  generateCalendar() {
    const firstDay = new Date(this.currentYear, this.currentMonth, 1).getDay();
    const daysInMonth = new Date(this.currentYear, this.currentMonth + 1, 0).getDate();

    const weeks: number[][] = [];
    let week: number[] = new Array(firstDay).fill(0);

    for (let day = 1; day <= daysInMonth; day++) {
      week.push(day);
      if (week.length === 7) {
        weeks.push(week);
        week = [];
      }
    }

    if (week.length > 0) {
      while (week.length < 7) {
        week.push(0);
      }
      weeks.push(week);
    }

    this.daysMatrix = weeks;
  }

  selectDay(day: number) {
    if (day !== 0) {
      this.selectedDay = day;
      this.showNotePanel = true;
    }
  }

  saveNote(noteText: string) {
    if (this.selectedDay) {
      const key = this.getDateKey(this.selectedDay);
      this.notes[key] = noteText;
      alert('Nota guardada correctamente');
    }
  }

  regresar() {
    this.showNotePanel = false;
  }

  hasNote(day: number): boolean {
    const key = this.getDateKey(day);
    return !!this.notes[key];
  }


  isToday(day: number): boolean {
    if (day === 0) return false; // Ignorar celdas vacías
    const todayDate = new Date();
    return (
      day === todayDate.getDate() &&
      this.currentMonth === todayDate.getMonth() &&
      this.currentYear === todayDate.getFullYear()
    );
  }

}
