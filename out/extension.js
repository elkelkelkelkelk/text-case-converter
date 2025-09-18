'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.deactivate = exports.activate = void 0;
const vscode = require('vscode');
// 文本格式转换工具函数
class TextCaseConverter {
    // 转换为驼峰格式 (camelCase)
    static toCamelCase(text) {
        return text
            .replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) => {
                return index === 0 ? word.toLowerCase() : word.toUpperCase();
            })
            .replace(/\s+|_|-/g, '');
    }
    // 转换为帕斯卡格式 (PascalCase)
    static toPascalCase(text) {
        return text
            .replace(/(?:^\w|[A-Z]|\b\w)/g, (word) => {
                return word.toUpperCase();
            })
            .replace(/\s+|_|-/g, '');
    }
    // 转换为蛇形格式 (snake_case)
    static toSnakeCase(text) {
        return text
            .replace(/\W+/g, ' ')
            .split(/ |\B(?=[A-Z])/)
            .map((word) => word.toLowerCase())
            .join('_');
    }
    // 转换为短横线格式 (kebab-case)
    static toKebabCase(text) {
        return text
            .replace(/\W+/g, ' ')
            .split(/ |\B(?=[A-Z])/)
            .map((word) => word.toLowerCase())
            .join('-');
    }
    // 转换为大写
    static toUpperCase(text) {
        return text.toUpperCase();
    }
    // 转换为小写
    static toLowerCase(text) {
        return text.toLowerCase();
    }
}
// 替换选中文本的通用函数
function replaceSelectedText(converter) {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
        vscode.window.showErrorMessage('没有活动的编辑器');
        return;
    }
    const selection = editor.selection;
    if (selection.isEmpty) {
        vscode.window.showWarningMessage('请先选择要转换的文本');
        return;
    }
    const selectedText = editor.document.getText(selection);
    const convertedText = converter(selectedText);
    editor.edit((editBuilder) => {
        editBuilder.replace(selection, convertedText);
    });
}
function activate(context) {
    console.log('文本格式转换器插件已激活');
    // 注册所有命令
    const commands = [
        vscode.commands.registerCommand('textCaseConverter.toCamelCase', () => {
            replaceSelectedText(TextCaseConverter.toCamelCase);
        }),
        vscode.commands.registerCommand('textCaseConverter.toPascalCase', () => {
            replaceSelectedText(TextCaseConverter.toPascalCase);
        }),
        vscode.commands.registerCommand('textCaseConverter.toSnakeCase', () => {
            replaceSelectedText(TextCaseConverter.toSnakeCase);
        }),
        vscode.commands.registerCommand('textCaseConverter.toKebabCase', () => {
            replaceSelectedText(TextCaseConverter.toKebabCase);
        }),
        vscode.commands.registerCommand('textCaseConverter.toUpperCase', () => {
            replaceSelectedText(TextCaseConverter.toUpperCase);
        }),
        vscode.commands.registerCommand('textCaseConverter.toLowerCase', () => {
            replaceSelectedText(TextCaseConverter.toLowerCase);
        }),
    ];
    // 将所有命令添加到上下文中
    commands.forEach((command) => context.subscriptions.push(command));
}
exports.activate = activate;
function deactivate() {
    console.log('文本格式转换器插件已停用');
}
exports.deactivate = deactivate;
//# sourceMappingURL=extension.js.map
