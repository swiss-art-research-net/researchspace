/**
 * ResearchSpace
 * Copyright (C) 2026, © Trustees of the British Museum
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 */

import * as React from 'react';

import { Rdf } from 'platform/api/rdf';

import { FieldValue } from '../FieldValues';
import { StaticComponent, StaticFieldProps } from './StaticComponent';

/** Displays and, when enabled by the enclosing composite input, edits its subject IRI. */
export interface SubjectInputProps extends StaticFieldProps {}

export class SubjectInput extends StaticComponent<SubjectInputProps, {}> {
  render() {
    const { model, subjectInputDisabled } = this.props;
    if (!model || !FieldValue.isComposite(model)) {
      return null;
    }

    return (
      <div className='semantic-form-subject-input'>
        <div className='semantic-form-subject-input__header'>
          <label className='semantic-form-subject-input__label'>IRI</label>
          {model.editableSubject ? (
            <label className='semantic-form-subject-input__suggest-label'>
              (Suggest IRI&nbsp;
              <input
                type='checkbox'
                checked={Boolean(model.suggestSubject)}
                onChange={this.onChangeSuggestingMode}
                disabled={subjectInputDisabled}
              />
              )
            </label>
          ) : null}
        </div>
        <input
          className='semantic-form-subject-input__input form-control'
          readOnly={!model.editableSubject}
          disabled={subjectInputDisabled}
          aria-label='IRI'
          value={model.subject.value}
          onChange={this.onChangeSubject}
        />
      </div>
    );
  }

  private onChangeSuggestingMode = () => {
    const { model, setSuggestSubject } = this.props;
    if (model && FieldValue.isComposite(model) && model.editableSubject && setSuggestSubject) {
      setSuggestSubject(!model.suggestSubject);
    }
  };

  private onChangeSubject = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (this.props.updateSubject) {
      this.props.updateSubject(Rdf.iri(event.currentTarget.value));
    }
  };
}

export default SubjectInput;
