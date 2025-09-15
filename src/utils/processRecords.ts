'use client';

import { differenceInDays, parse } from 'date-fns';

export type RecordRow = {
  EmpID: string;
  ProjectID: string;
  DateFrom: string;
  DateTo: string | null;
};

export type ResultRow = {
  emp1: string;
  emp2: string;
  projectId: string;
  daysWorked: number;
};

export const supportedFormats = [
    'yyyy-MM-dd',
    'MM/dd/yyyy',
    'dd/MM/yyyy',
    'yyyy/MM/dd',
    'dd-MM-yyyy',
    'MM-dd-yyyy',
    'MMM dd yyyy',
    'MMM d yyyy',
    'd MMM yyyy',
    'dd.MM.yyyy',
    'yyyy.MM.dd',
  ];

function parseDate(date: string | null): Date {
  if (!date || date.toUpperCase() === 'NULL') return new Date();

  for (const format of supportedFormats) {
    try {
      const parsed = parse(date.trim(), format, new Date());
      if (!isNaN(parsed.getTime())) return parsed;
    } catch {}
  }

  return new Date(); // fallback
}

function getPairKey(id1: string, id2: string): string {
  return [id1, id2].sort().join('-');
}

export function processRecords(data: RecordRow[]): { rows: ResultRow[]; totalDays: number } {
  const groupedByProject: Record<string, RecordRow[]> = {};

  data.forEach((row) => {
    if (!groupedByProject[row.ProjectID]) groupedByProject[row.ProjectID] = [];
    groupedByProject[row.ProjectID].push(row);
  });

  const pairMap: Record<string, ResultRow[]> = {};

  for (const projectId in groupedByProject) {
    const employees = groupedByProject[projectId];

    for (let i = 0; i < employees.length; i++) {
      for (let j = i + 1; j < employees.length; j++) {
        const empA = employees[i];
        const empB = employees[j];

        const fromA = parseDate(empA.DateFrom);
        const toA = parseDate(empA.DateTo);
        const fromB = parseDate(empB.DateFrom);
        const toB = parseDate(empB.DateTo);

        const overlapStart = fromA > fromB ? fromA : fromB;
        const overlapEnd = toA < toB ? toA : toB;

        if (overlapStart <= overlapEnd) {
          const days = differenceInDays(overlapEnd, overlapStart);
          const key = getPairKey(empA.EmpID, empB.EmpID);

          if (!pairMap[key]) pairMap[key] = [];

          pairMap[key].push({
            emp1: empA.EmpID,
            emp2: empB.EmpID,
            projectId,
            daysWorked: days,
          });
        }
      }
    }
  }

  let maxPairKey = '';
  let maxTotal = 0;

  for (const key in pairMap) {
    const total = pairMap[key].reduce((acc, row) => acc + row.daysWorked, 0);
    if (total > maxTotal) {
      maxTotal = total;
      maxPairKey = key;
    }
  }

  return {
    rows: pairMap[maxPairKey] || [],
    totalDays: maxTotal,
  };
}
