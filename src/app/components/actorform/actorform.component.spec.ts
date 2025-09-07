import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActorformComponent } from './actorform.component';

describe('ActorformComponent', () => {
  let component: ActorformComponent;
  let fixture: ComponentFixture<ActorformComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ActorformComponent]
    });
    fixture = TestBed.createComponent(ActorformComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
