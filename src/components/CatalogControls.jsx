import { Box, Checkbox, FormControl, FormControlLabel, InputLabel, MenuItem, Select, TextField } from '@mui/material';
import { categories } from '../catalog.js';

export default function CatalogControls({ filters, onChange }) {
  const { query, category, sort, availableOnly } = filters;

  return (
    <Box component="section" aria-label="Фильтры каталога" sx={{ display: 'grid', gap: 2, gridTemplateColumns: { md: 'repeat(3, 1fr)' } }}>
      <TextField id="catalog-search" type="search" label="Поиск товара" value={query} onChange={(event) => onChange('query', event.target.value)} />
      <FormControl>
        <InputLabel id="catalog-category-label">Категория</InputLabel>
        <Select id="catalog-category" labelId="catalog-category-label" label="Категория" value={category} onChange={(event) => onChange('category', event.target.value)}>
          <MenuItem value="all">Все товары</MenuItem>
          {Object.entries(categories).map(([id, name]) => <MenuItem key={id} value={id}>{name}</MenuItem>)}
        </Select>
      </FormControl>
      <FormControl>
        <InputLabel id="catalog-sort-label">Сортировка</InputLabel>
        <Select id="catalog-sort" labelId="catalog-sort-label" label="Сортировка" value={sort} onChange={(event) => onChange('sort', event.target.value)}>
          <MenuItem value="default">По умолчанию</MenuItem>
          <MenuItem value="asc">Сначала дешёвые</MenuItem>
          <MenuItem value="desc">Сначала дорогие</MenuItem>
          <MenuItem value="name">По названию</MenuItem>
        </Select>
      </FormControl>
      <FormControlLabel
        label="Только в наличии"
        control={<Checkbox checked={availableOnly} onChange={(event) => onChange('availableOnly', event.target.checked)} />}
      />
    </Box>
  );
}
