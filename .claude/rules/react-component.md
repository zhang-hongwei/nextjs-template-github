---
description: React component development guidelines using MUI
globs: *.tsx
alwaysApply: false
---

# React Component Development Guidelines

## Component Framework Priority

When selecting components, follow this priority order:
1. **src/components** (Custom project components)
2. **@mui/material** (MUI core components)
3. **@mui/x-*** (MUI X components for advanced features)
4. Other installed component packages

## Styling Approach

### Primary: MUI Theme System

Use MUI's theme system and sx prop for styling:

```tsx
import { Box, Typography, Button } from '@mui/material';
import { useTheme } from '@mui/material/styles';

const MyComponent = () => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        backgroundColor: 'background.paper',
        borderRadius: theme.spacing(1),
        padding: theme.spacing(2),
        boxShadow: theme.shadows[2],
      }}
    >
      <Typography variant="h5" color="primary">
        Component Title
      </Typography>
    </Box>
  );
};
```

### Secondary: Styled Components

For complex styling, use styled-components with MUI:

```tsx
import { styled } from '@mui/material/styles';
import { Paper } from '@mui/material';

const StyledCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: theme.spacing(2),
  backgroundColor: theme.palette.background.paper,
  boxShadow: theme.shadows[4],
  '&:hover': {
    boxShadow: theme.shadows[8],
    transform: 'translateY(-2px)',
    transition: theme.transitions.create(['box-shadow', 'transform']),
  },
}));
```

## Layout Components

### Use MUI Layout Components

```tsx
import { Grid, Stack, Box } from '@mui/material';

// Grid for 2D layouts
<Grid container spacing={2}>
  <Grid size={{ xs: 12, md: 6 }}>
    <Box>Content 1</Box>
  </Grid>
  <Grid size={{ xs: 12, md: 6 }}>
    <Box>Content 2</Box>
  </Grid>
</Grid>

// Stack for 1D layouts
<Stack direction="row" spacing={2} alignItems="center">
  <Button>Action 1</Button>
  <Button>Action 2</Button>
</Stack>

// Box for simple containers
<Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
  <Typography>Centered Content</Typography>
</Box>
```

## MUI Theme Token System

### Access Theme Tokens

```tsx
import { useTheme } from '@mui/material/styles';

const Component = () => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        color: theme.palette.primary.main,
        backgroundColor: theme.palette.background.paper,
        padding: theme.spacing(2),
        borderRadius: theme.shape.borderRadius,
        margin: theme.spacing(1, 2), // top/bottom: 8px, left/right: 16px
      }}
    />
  );
};
```

### Common Theme Tokens

Use these theme tokens instead of hardcoded values:

**Colors:**
- `theme.palette.primary.main`
- `theme.palette.secondary.main`
- `theme.palette.error.main`
- `theme.palette.background.paper`
- `theme.palette.text.primary`

**Spacing:**
- `theme.spacing(1)` // 8px
- `theme.spacing(2)` // 16px
- `theme.spacing(0.5)` // 4px

**Typography:**
- `theme.typography.h1` to `theme.typography.h6`
- `theme.typography.body1`, `theme.typography.body2`
- `theme.typography.caption`

**Shadows & Borders:**
- `theme.shadows[1]` to `theme.shadows[24]`
- `theme.shape.borderRadius`

**Breakpoints:**
- `theme.breakpoints.up('sm')`
- `theme.breakpoints.down('md')`

## Form Components

### Use MUI Form Components

```tsx
import {
  TextField,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Button,
  Box
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';

const FormComponent = () => {
  const { control, handleSubmit } = useForm();

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)}>
      <Controller
        name="email"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="Email"
            type="email"
            fullWidth
            margin="normal"
            variant="outlined"
          />
        )}
      />

      <Button type="submit" variant="contained" sx={{ mt: 2 }}>
        Submit
      </Button>
    </Box>
  );
};
```

## Key MUI Components

### Core Components
- **Box** - Universal container with sx prop
- **Stack** - 1D flexbox layouts
- **Grid** - 2D responsive layouts
- **Container** - Centered content with max-width
- **Paper** - Elevated surfaces

### Navigation
- **AppBar** - Top navigation
- **Drawer** - Side navigation
- **Breadcrumbs** - Navigation breadcrumbs
- **BottomNavigation** - Bottom navigation

### Data Display
- **Typography** - Text display
- **Table**, **TableBody**, **TableCell**, **TableHead**, **TableRow**
- **List**, **ListItem**, **ListItemText**, **ListItemIcon**
- **Card**, **CardContent**, **CardActions**
- **Avatar**, **Chip**, **Badge**

### Form & Input
- **TextField** - Text inputs (avoid for simple cases, use OutlinedInput)
- **OutlinedInput** - Preferred for simple text inputs
- **Select**, **MenuItem** - Dropdowns
- **Checkbox**, **Radio**, **Switch** - Selection inputs
- **Button**, **IconButton**, **Fab** - Action triggers

### Feedback
- **Dialog** - Modal dialogs
- **Snackbar** - Toast notifications
- **Alert** - Contextual messages
- **CircularProgress**, **LinearProgress** - Loading indicators

## Best Practices

1. **Always use theme tokens** instead of hardcoded values
2. **Prefer sx prop** over inline styles for MUI components
3. **Use semantic HTML** elements when possible
4. **Follow responsive design** patterns with Grid and breakpoints
5. **Implement proper accessibility** with ARIA attributes
6. **Use TypeScript interfaces** for component props
7. **Keep components small** and focused on single responsibility