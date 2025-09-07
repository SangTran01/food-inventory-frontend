import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FoodlistComponent } from './components/foodlist/foodlist.component';
import { FoodformComponent } from './components/foodform/foodform.component';

const routes: Routes = [
  { path: '', component: FoodlistComponent },
  { path: 'add', component: FoodformComponent },
  { path: 'edit/:id', component: FoodformComponent },
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
