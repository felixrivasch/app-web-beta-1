import { Component, Input, OnInit } from '@angular/core';
import { ProcessMessage } from 'src/app/model/process-message';

@Component({
  selector: 'app-modal-dialog-excel-generation',
  templateUrl: './modal-dialog-excel-generation.component.html',
  styleUrls: ['./modal-dialog-excel-generation.component.scss']
})
export class ModalDialogExcelGenerationComponent implements OnInit {

  @Input() dataProcess: ProcessMessage;
  @Input() blocking: boolean;
  showExcelIcon: boolean = false;

  constructor() {}

  ngOnInit(): void {
  }

  showIcon(hideIcon: boolean) {
    this.showExcelIcon = hideIcon;
  }
}
