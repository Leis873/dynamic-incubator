import { Component, ChangeDetectionStrategy, inject, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Location } from '@angular/common';
import { SurveysCollectionStore } from '../../../core/store/surveys-collection/surveys-collection.store';
import { SurveyDefinition } from '../../../core/store/surveys-collection/surveys-collection.model';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';

@Component({
  selector: 'app-creator',
  standalone: true,
  imports: [FormsModule, NavbarComponent],
  templateUrl: './creator.component.html',
  styleUrls: ['./creator.component.scss'],
  changeDetection: ChangeDetectionStrategy.Default,
})
export class CreatorComponent implements OnInit {
  store = inject(SurveysCollectionStore);
  router = inject(Router);
  route = inject(ActivatedRoute);
  location = inject(Location);

  surveyDef: SurveyDefinition = {
    metadata: {
      id: crypto.randomUUID(),
      title: '',
      description: '',
      creatorId: '', // Filled in securely by store
      createdAt: new Date().toISOString(),
      isPublic: true,
    },
    q3Prompt: 'What do you think our organization could do to better support your growth?',
    q4Prompt: 'Can you share a specific instance or experience?',
    topics: []
  };

  newTopic = '';
  isEditMode = false;

  ngOnInit() {
    const editId = this.route.snapshot.paramMap.get('id');
    if (editId) {
      const existing = this.store.surveys().find(s => s.metadata.id === editId);
      if (existing) {
        this.surveyDef = JSON.parse(JSON.stringify(existing));
        this.isEditMode = true;
      }
    }
  }

  addTopic() {
    if (this.newTopic.trim()) {
      this.surveyDef.topics.push(this.newTopic.trim());
      this.newTopic = '';
    }
  }

  removeTopic(index: number) {
    this.surveyDef.topics.splice(index, 1);
  }

  isValid() {
    return this.surveyDef.metadata.title.trim().length > 0 &&
           this.surveyDef.q3Prompt.trim().length > 0 &&
           this.surveyDef.q4Prompt.trim().length > 0 &&
           this.surveyDef.topics.length > 0;
  }

  onSave() {
    if (!this.isValid()) {
      alert('Saving as Draft (Missing fields or topics)');
      this.surveyDef.metadata.isPublic = false;
    }

    if (this.isEditMode) {
      this.store.updateSurvey(this.surveyDef);
    } else {
      this.store.addSurvey(this.surveyDef);
    }
    
    this.router.navigate(['/surveys']);
  }
  
  onCancel() {
    this.location.back();
  }
}
