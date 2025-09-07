import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './components/header/header.component';
import { FoodlistComponent } from './components/foodlist/foodlist.component';
import { FooditemComponent } from './components/foodlist/fooditem/fooditem.component';
import { HttpClientModule } from '@angular/common/http';
import { FoodformComponent } from './components/foodform/foodform.component';
import { ActorformComponent } from './components/actorform/actorform.component';
import { ReactformComponent } from './components/reactform/reactform.component';
import { ReactiveFormsModule } from '@angular/forms';
import { BuilderformComponent } from './components/builderform/builderform.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FoodlistComponent,
    FooditemComponent,
    FoodformComponent,
    ReactformComponent,
    BuilderformComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ActorformComponent,
    ReactiveFormsModule,
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
