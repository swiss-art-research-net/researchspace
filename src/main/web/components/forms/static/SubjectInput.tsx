/**
 * ResearchSpace
 * Copyright (C) 2026, © Trustees of the British Museum
 */
import * as React from 'react';

import { Rdf } from 'platform/api/rdf';

import { FieldValue } from '../FieldValues';
import { StaticComponent, StaticFieldProps } from './StaticComponent';

/** Displays and, when enabled by the enclosing composite input, edits its subject IRI. */
export class SubjectInput extends StaticComponent<StaticFieldProps, {}> {
  render() {
    const { model } = this.props;
    if (!FieldValue.isComposite(model)) {
      return null;
    }
    return (
      <div className='semantic-form-subject-input'>
        <div className='semantic-form-subject-input__header'>
          <label className='semantic-form-subject-input__label'>IRI</label>
          {model.editableSubject && (
            <label className='semantic-form-subject-input__suggest-label'>
              (Suggest IRI&nbsp;
              <input type='checkbox' checked={model.suggestSubject} onChange={this.onChangeSuggestingMode} />
              )
            </label>
          )}
        </div>
        <input
          className='semantic-form-subject-input__input form-control'
          readOnly={!model.editableSubject}
          value={model.subject.value}
          onChange={this.onChangeSubject}
        />
      </div>
    );
  }

  private onChangeSuggestingMode = () => {
    if (FieldValue.isComposite(this.props.model) && this.props.model.editableSubject) {
      if (this.props.setSuggestSubject) {
        this.props.setSuggestSubject(!this.props.model.suggestSubject);
      }
    }
  };

  private onChangeSubject = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (this.props.updateSubject) {
      this.props.updateSubject(Rdf.iri(event.currentTarget.value));
    }
  };
}

export default SubjectInput;
