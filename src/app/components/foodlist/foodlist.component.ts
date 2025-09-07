import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FoodItem } from 'src/app/models/food-item';
import { FoodService } from 'src/app/services/food.service';

@Component({
  selector: 'app-foodlist',
  templateUrl: './foodlist.component.html',
  styleUrls: ['./foodlist.component.css'],
  providers: [HttpClient],
})
export class FoodlistComponent {
  isLoading = false;
  foods: FoodItem[] = [];

  constructor(private foodService: FoodService, private router: Router) {}

  ngOnInit() {
    this.isLoading = true;
    this.loadFoodItems();
    this.isLoading = false;
  }

  onClick() {
    alert('Button clicked!');
  }

  handleEdit(food: FoodItem) {
    this.router.navigate(['/edit', food?.itemId]);
  }

  handleDelete(food: FoodItem) {
    console.log('delete ' + food?.itemName);
    this.foodService.deleteFood(food?.itemId).subscribe({
      next: () => this.loadFoodItems(),
      error: (error) => {
        console.error('Error deleting food:', error);
        alert(error.error);
      },
    });
  }

  loadFoodItems() {
    this.foodService.getFoods().subscribe({
      next: (data) => {
        this.foods = data;
      },
      error: (error) => console.error('Error loading foods:', error),
    });
  }
}
