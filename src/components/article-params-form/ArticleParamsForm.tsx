import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { useRef, useState } from 'react';
import { useOutsideClickClose } from 'src/ui/select/hooks/useOutsideClickClose';
import { Select } from 'src/ui/select';
import { RadioGroup } from 'src/ui/radio-group';
import { Separator } from 'src/ui/separator';

import styles from './ArticleParamsForm.module.scss';
import { clsx } from 'clsx';
import {
	ArticleStateType,
	backgroundColors,
	contentWidthArr,
	defaultArticleState,
	fontColors,
	fontFamilyOptions,
	fontSizeOptions,
} from 'src/constants/articleProps';

type ArticleParamsFormProps = {
	isOpen: boolean;
	onClick: () => void;
	articleState: ArticleStateType;
	onArticleStateChange: (newState: ArticleStateType) => void;
};

export const ArticleParamsForm = ({
	isOpen,
	onClick,
	articleState,
	onArticleStateChange,
}: ArticleParamsFormProps) => {
	const formRef = useRef<HTMLFormElement>(null);
	const [formState, setFormState] = useState<ArticleStateType>(articleState);

	const handleClose = () => {
		if (isOpen) {
			onClick();
		}
	};

	useOutsideClickClose({
		isOpen,
		rootRef: formRef,
		onClose: handleClose,
		onChange: (newValue) => {
			if (!newValue) {
				onClick();
			}
		},
	});

	const handleFontFamilyChange = (option: (typeof fontFamilyOptions)[0]) => {
		setFormState({
			...formState,
			fontFamilyOption: option,
		});
	};

	const handleFontSizeChange = (option: (typeof fontSizeOptions)[0]) => {
		setFormState({
			...formState,
			fontSizeOption: option,
		});
	};

	const handleFontColorChange = (option: (typeof fontColors)[0]) => {
		setFormState({
			...formState,
			fontColor: option,
		});
	};

	const handleBackgroundColorChange = (
		option: (typeof backgroundColors)[0]
	) => {
		setFormState({
			...formState,
			backgroundColor: option,
		});
	};

	const handleContentWidthChange = (option: (typeof contentWidthArr)[0]) => {
		setFormState({
			...formState,
			contentWidth: option,
		});
	};

	const handleFormSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		onArticleStateChange(formState);
		onClick();
	};

	const handleFormReset = () => {
		setFormState(defaultArticleState);
	};

	return (
		<>
			<ArrowButton isOpen={isOpen} onClick={onClick} />
			<aside
				className={clsx(styles.container, { [styles.container_open]: isOpen })}>
				<form
					className={styles.form}
					ref={formRef}
					onSubmit={handleFormSubmit}
					onReset={handleFormReset}>
					<h2 className={styles.title}>ЗАДАЙТЕ ПАРАМЕТРЫ</h2>

					<div className={styles.formSection}>
						<Select
							selected={formState.fontFamilyOption}
							onChange={handleFontFamilyChange}
							options={fontFamilyOptions}
							title='ШРИФТ'
						/>
					</div>

					<div className={styles.formSection}>
						<RadioGroup
							name='fontSize'
							options={fontSizeOptions}
							selected={formState.fontSizeOption}
							onChange={handleFontSizeChange}
							title='РАЗМЕР ШРИФТА'
						/>
					</div>

					<div className={styles.formSection}>
						<Select
							selected={formState.fontColor}
							onChange={handleFontColorChange}
							options={fontColors}
							title='ЦВЕТ ШРИФТА'
						/>
					</div>

					<Separator />

					<div className={styles.formSection}>
						<Select
							selected={formState.backgroundColor}
							onChange={handleBackgroundColorChange}
							options={backgroundColors}
							title='ЦВЕТ ФОНА'
						/>
					</div>

					<div className={styles.formSection}>
						<Select
							selected={formState.contentWidth}
							onChange={handleContentWidthChange}
							options={contentWidthArr}
							title='ШИРИНА КОНТЕНТА'
						/>
					</div>

					<div className={styles.bottomContainer}>
						<Button title='Сбросить' htmlType='reset' type='clear' />
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};
