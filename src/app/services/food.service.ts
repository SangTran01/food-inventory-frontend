import { Injectable } from '@angular/core';
import { FoodItem } from '../models/food-item';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class FoodService {
  constructor(private http: HttpClient) {}

  private apiUrl = 'http://localhost:5102/api/fooditems'; // Your .NET API

  getFoods(): Observable<FoodItem[]> {
    // Logic to fetch food items from an API or database
    return this.http.get<FoodItem[]>(this.apiUrl);
  }

  getFoodById(id: number): Observable<FoodItem> {
    return this.http.get<FoodItem>(`${this.apiUrl}/${id}`);
  }

  addFood(food: FoodItem): Observable<FoodItem> {
    return this.http.post<FoodItem>(this.apiUrl, food);
  }

  updateFood(food: FoodItem): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${food.itemId}`, food);
  }

  deleteFood(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
